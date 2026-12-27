const db = require('../data/dbStorage');

function extractNutritionPerServing(sup = {}) {
  if (sup.nutritionPerServing) return sup.nutritionPerServing;

  const text = `${sup.nutritionFacts || ''} ${sup.tagline || ''}`;
  const calMatch = text.match(/(\d+(?:\.\d+)?)\s*kcal/i);
  const proMatch = text.match(/(\d+(?:\.\d+)?)\s*g\s*Protein/i);
  const carbMatch = text.match(/(\d+(?:\.\d+)?)\s*g\s*(?:Complex\s*)?Carbs?/i);
  const fatMatch = text.match(/(\d+(?:\.\d+)?)\s*g\s*Fat/i);
  const servingMatch = text.match(/Per\s+([^:•]+)/i);

  const hasVerifiedMacros = Boolean(calMatch || proMatch);
  return {
    verified: hasVerifiedMacros,
    servingSize: servingMatch ? servingMatch[1].trim() : (sup.commonUsage ? sup.commonUsage.split('.')[0] : '1 serving'),
    calories: calMatch ? Math.round(Number(calMatch[1])) : (proMatch ? Math.round(Number(proMatch[1]) * 4.5) : 0),
    protein: proMatch ? Math.round(Number(proMatch[1]) * 10) / 10 : 0,
    carbs: carbMatch ? Math.round(Number(carbMatch[1]) * 10) / 10 : 0,
    fat: fatMatch ? Math.round(Number(fatMatch[1]) * 10) / 10 : 0
  };
}

function enrichSupplement(sup) {
  const firstLink = (sup.buyLinks && sup.buyLinks[0]) || (sup.shoppingLinks && sup.shoppingLinks[0]) || {};
  return {
    ...sup,
    galleryImages: sup.galleryImages && sup.galleryImages.length > 0 ? sup.galleryImages : [sup.imageUrl || sup.image].filter(Boolean),
    officialBrandUrl: sup.officialBrandUrl || firstLink.url || '',
    onlineShoppingUrl: sup.onlineShoppingUrl || firstLink.url || '',
    availability: sup.availability || 'In Stock',
    nutritionPerServing: extractNutritionPerServing(sup)
  };
}

exports.getSupplements = async (req, res) => {
  try {
    const supplements = db.getCollection('supplements').map(enrichSupplement);
    const { category, brand, search } = req.query;

    let filtered = [...supplements];
    if (category && category !== 'all') {
      const catLower = category.toLowerCase();
      filtered = filtered.filter(s => {
        const sc = (s.category || '').toLowerCase();
        const sn = (s.name || '').toLowerCase();
        if (catLower === 'whey protein') return sc.includes('protein') && !sc.includes('gainer');
        if (catLower === 'bcaa' || catLower === 'bcaa & amino acids') return sn.includes('bcaa') || sn.includes('amino');
        if (catLower === 'mass gainer') return sc.includes('gainer') || sn.includes('gainer');
        if (catLower === 'fish oil' || catLower === 'fish oil & omega-3') return sn.includes('omega') || sn.includes('fish oil');
        if (catLower === 'creatine') return sc.includes('creatine') || sn.includes('creatine') || sc.includes('strength');
        if (catLower === 'pre-workout') return sc.includes('pre-workout') || sn.includes('pre-workout') || sn.includes('karnage') || sn.includes('c4');
        if (catLower === 'vitamins') return sc.includes('micro') || sn.includes('multivitamin') || sn.includes('zma') || sn.includes('vitamin');
        if (catLower === 'other supplements') {
          return !sc.includes('protein') && !sc.includes('gainer') && !sn.includes('bcaa') && !sn.includes('omega') && !sn.includes('fish oil');
        }
        return sc.includes(catLower);
      });
    }
    if (brand && brand !== 'all') {
      const brandLower = brand.toLowerCase();
      filtered = filtered.filter(s => {
        if (brandLower === 'bm') {
          return s.brandCode === 'BM' || (s.brand && s.brand.toLowerCase().includes('bigmuscles'));
        }
        if (brandLower === 'mb') {
          return s.brandCode === 'MB' || (s.brand && s.brand.toLowerCase().includes('muscleblaze'));
        }
        if (brandLower === 'on') {
          return s.brandCode === 'ON' || (s.brand && s.brand.toLowerCase().includes('optimum nutrition'));
        }
        if (brandLower === 'nutrabay') {
          return (s.brand && s.brand.toLowerCase().includes('nutrabay')) ||
            (Array.isArray(s.buyLinks) && s.buyLinks.some(l => l.store && l.store.toLowerCase().includes('nutrabay')));
        }
        if (brandLower === 'other') {
          const b = (s.brand || '').toLowerCase();
          return !b.includes('bigmuscles') && !b.includes('muscleblaze') && !b.includes('optimum nutrition');
        }
        return s.brand && s.brand.toLowerCase().includes(brandLower);
      });
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(s =>
        (s.name && s.name.toLowerCase().includes(q)) ||
        (s.brand && s.brand.toLowerCase().includes(q)) ||
        (s.category && s.category.toLowerCase().includes(q)) ||
        (s.purpose && s.purpose.toLowerCase().includes(q)) ||
        (s.tagline && s.tagline.toLowerCase().includes(q))
      );
    }

    return res.status(200).json({
      success: true,
      count: filtered.length,
      safetyNotice: 'Important: Dietary supplements are not intended to diagnose, treat, cure, or prevent any medical condition. Always review with a licensed healthcare practitioner before commencing new supplementation protocols.',
      supplements: filtered
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRecommendations = async (req, res) => {
  try {
    const user = db.findById('users', req.userId) || {};
    const today = new Date().toISOString().split('T')[0];
    const dietLog = db.findOne('dietPlans', d => d.userId === req.userId && d.date === today);
    const meals = dietLog?.meals || [];

    const consumedCalories = meals.reduce((s, m) => s + (Number(m.calories) || 0), 0);
    const consumedProtein = meals.reduce((s, m) => s + (Number(m.protein) || 0), 0);
    const targetCalories = user.targetCalories || 2600;
    const targetProtein = user.targetProtein || 150;
    const remainingCalories = Math.max(0, targetCalories - consumedCalories);
    const remainingProtein = Math.max(0, targetProtein - consumedProtein);

    const goal = (user.primaryGoal || 'General Fitness').toLowerCase();
    const allSups = db.getCollection('supplements').map(enrichSupplement);
    const findById = (id) => allSups.find(s => s.id === id);

    const picks = [];
    let goalHeadline = 'Balanced Nutrition & Recovery';

    if (goal.includes('muscle') || goal.includes('bulk') || goal.includes('strength')) {
      goalHeadline = 'Muscle Building & Strength Support';
      const whey = findById('mb_biozyme') || findById('bm_whey') || findById('sup_1');
      if (whey) {
        picks.push({
          ...whey,
          recommendationReason: `Helps close your ${Math.round(remainingProtein)}g remaining daily protein target for muscle protein synthesis.`
        });
      }
      const creatine = findById('mb_creatine') || findById('bm_creatine') || findById('sup_2');
      if (creatine) {
        picks.push({
          ...creatine,
          recommendationReason: 'Optional evidence-backed strength aid for ATP regeneration and progressive overload.'
        });
      }
    } else if (goal.includes('weight gain') || goal.includes('gain')) {
      goalHeadline = 'Calorie Surplus & Healthy Weight Gain';
      const gainer = findById('mb_gainer') || findById('bm_gainer');
      if (gainer) {
        picks.push({
          ...gainer,
          recommendationReason: `Supports your ${Math.round(remainingCalories)} kcal remaining daily calorie target when whole meals fall short.`
        });
      }
      const pb = findById('sup_10') || findById('sup_9');
      if (pb) {
        picks.push({
          ...pb,
          recommendationReason: 'Calorie-dense whole-food fat & protein source for clean weight gain.'
        });
      }
    } else if (goal.includes('fat') || goal.includes('cut') || goal.includes('lose')) {
      goalHeadline = 'Fat Loss — Protein Preservation Focus';
      const isolate = findById('bm_whey') || findById('sup_15') || findById('mb_biozyme');
      if (isolate) {
        picks.push({
          ...isolate,
          recommendationReason: `Prioritizes lean protein (${Math.round(remainingProtein)}g remaining today) to preserve muscle in a calorie deficit — no unnecessary gainers needed.`
        });
      }
      const omega = findById('mb_fish_oil') || findById('sup_5');
      if (omega) {
        picks.push({
          ...omega,
          recommendationReason: 'Supports joint recovery and inflammation control during deficit training.'
        });
      }
    } else {
      goalHeadline = 'Recovery & General Wellness';
      const omega = findById('mb_fish_oil') || findById('sup_5');
      if (omega) {
        picks.push({
          ...omega,
          recommendationReason: 'Supports cardiovascular health and post-training joint recovery.'
        });
      }
      const multi = findById('mb_multivitamin') || findById('sup_8');
      if (multi) {
        picks.push({
          ...multi,
          recommendationReason: 'Fills daily micronutrient gaps alongside whole-food meals.'
        });
      }
    }

    return res.status(200).json({
      success: true,
      profileSummary: {
        goal: user.primaryGoal || 'General Fitness',
        goalHeadline,
        fitnessLevel: user.fitnessLevel || 'Intermediate',
        weightKg: user.weight || 72,
        heightCm: user.height || 173,
        targetCalories,
        targetProtein,
        consumedCalories,
        consumedProtein,
        remainingCalories,
        remainingProtein
      },
      recommendations: picks
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const items = db.find('supplementWishlist', w => w.userId === req.userId);
    return res.status(200).json({
      success: true,
      wishlist: items.map(i => i.supplementId)
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.toggleWishlist = async (req, res) => {
  try {
    const { supplementId } = req.body;
    if (!supplementId) {
      return res.status(400).json({ success: false, message: 'supplementId is required.' });
    }
    const existing = db.findOne('supplementWishlist', w => w.userId === req.userId && w.supplementId === supplementId);
    let added = false;
    if (existing) {
      db.delete('supplementWishlist', existing.id);
    } else {
      db.create('supplementWishlist', {
        userId: req.userId,
        supplementId,
        addedAt: new Date().toISOString()
      });
      added = true;
    }
    const updated = db.find('supplementWishlist', w => w.userId === req.userId).map(i => i.supplementId);
    return res.status(200).json({
      success: true,
      added,
      wishlist: updated
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const items = db.find('supplementCart', c => c.userId === req.userId);
    return res.status(200).json({
      success: true,
      cart: items.map(i => ({ supplementId: i.supplementId, quantity: i.quantity || 1 }))
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateCart = async (req, res) => {
  try {
    const { supplementId, action = 'add', quantity = 1 } = req.body;
    if (action === 'clear') {
      db.delete('supplementCart', c => c.userId === req.userId);
      return res.status(200).json({ success: true, cart: [] });
    }
    if (!supplementId) {
      return res.status(400).json({ success: false, message: 'supplementId is required.' });
    }

    const existing = db.findOne('supplementCart', c => c.userId === req.userId && c.supplementId === supplementId);
    if (action === 'remove') {
      if (existing) db.delete('supplementCart', existing.id);
    } else if (action === 'set') {
      const qty = Math.max(1, Number(quantity) || 1);
      if (existing) db.update('supplementCart', existing.id, { quantity: qty, updatedAt: new Date().toISOString() });
      else db.create('supplementCart', { userId: req.userId, supplementId, quantity: qty, updatedAt: new Date().toISOString() });
    } else {
      if (existing) db.update('supplementCart', existing.id, { quantity: (existing.quantity || 1) + 1, updatedAt: new Date().toISOString() });
      else db.create('supplementCart', { userId: req.userId, supplementId, quantity: 1, updatedAt: new Date().toISOString() });
    }

    const updated = db.find('supplementCart', c => c.userId === req.userId)
      .map(i => ({ supplementId: i.supplementId, quantity: i.quantity || 1 }));
    return res.status(200).json({ success: true, cart: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.logSupplementNutrition = async (req, res) => {
  try {
    const { supplementId, servings = 1, force = false } = req.body;
    if (!supplementId) {
      return res.status(400).json({ success: false, message: 'supplementId is required.' });
    }

    const sup = db.findOne('supplements', s => s.id === supplementId);
    if (!sup) {
      return res.status(404).json({ success: false, message: 'Supplement not found.' });
    }

    const macros = extractNutritionPerServing(sup);
    const mult = Math.max(0.5, Math.min(5, Number(servings) || 1));
    const calories = Math.round(macros.calories * mult);
    const protein = Math.round(macros.protein * mult * 10) / 10;
    const carbs = Math.round(macros.carbs * mult * 10) / 10;
    const fat = Math.round(macros.fat * mult * 10) / 10;

    const today = new Date().toISOString().split('T')[0];
    let dietLog = db.findOne('dietPlans', d => d.userId === req.userId && d.date === today);
    if (!dietLog) {
      dietLog = db.create('dietPlans', { userId: req.userId, date: today, meals: [] });
    }

    // Prevent accidental duplicate logging within 3 minutes
    const nowMs = Date.now();
    if (!force) {
      const recentDup = (dietLog.meals || []).find(m =>
        m.sourceSupplementId === supplementId &&
        m.loggedAt &&
        (nowMs - new Date(m.loggedAt).getTime()) < 3 * 60 * 1000
      );
      if (recentDup) {
        return res.status(409).json({
          success: false,
          duplicateWarning: true,
          message: `"${sup.name}" was already logged less than 3 minutes ago.`
        });
      }
    }

    const entry = {
      id: `sup_meal_${nowMs}`,
      category: 'Snacks',
      name: `${sup.name} (${mult} serving${mult > 1 ? 's' : ''})`,
      calories,
      protein,
      carbs,
      fat,
      fiber: 0,
      sourceSupplementId: sup.id,
      loggedAt: new Date(nowMs).toISOString()
    };

    const updatedMeals = [...(dietLog.meals || []), entry];
    db.update('dietPlans', dietLog.id, { meals: updatedMeals });

    const user = db.findById('users', req.userId) || {};
    const targetCalories = user.targetCalories || 2800;
    const targetProtein = user.targetProtein || 160;
    const consumedCalories = updatedMeals.reduce((s, m) => s + (Number(m.calories) || 0), 0);
    const consumedProtein = updatedMeals.reduce((s, m) => s + (Number(m.protein) || 0), 0);

    return res.status(200).json({
      success: true,
      message: `Logged 1 serving of ${sup.name} (+${protein}g protein, +${calories} kcal) to today's nutrition.`,
      entry,
      consumed: { calories: consumedCalories, protein: consumedProtein },
      targets: { calories: targetCalories, protein: targetProtein },
      remaining: {
        calories: Math.max(0, targetCalories - consumedCalories),
        protein: Math.max(0, targetProtein - consumedProtein)
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
