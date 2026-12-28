/**
 * Official Razorpay Checkout Launcher & Server-Side Verification Flow
 * Never trusts frontend callback alone — always verifies signature & payment status via backend.
 */
import { api } from './api';

const ensureRazorpayScript = () => {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      return resolve(true);
    }
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
};

export const launchRazorpayMembershipCheckout = async ({
  orderData,
  gymName,
  planName
}) => {
  const loaded = await ensureRazorpayScript();
  if (!loaded || !window.Razorpay) {
    throw new Error('Unable to load official Razorpay Checkout script. Please check your internet connection.');
  }

  return new Promise((resolve, reject) => {
    let settled = false;

    const rzp = new window.Razorpay({
      key: orderData.keyId,
      amount: orderData.amountPaise,
      currency: orderData.currency || 'INR',
      name: 'Fit Health',
      description: `${gymName} — ${planName}`,
      order_id: orderData.orderId,
      prefill: orderData.prefill || {},
      theme: { color: '#10b981' },
      handler: async (response) => {
        if (settled) return;
        settled = true;
        try {
          const verifyRes = await api.verifyOnlinePayment({
            applicationId: orderData.applicationId,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          resolve(verifyRes);
        } catch (err) {
          reject(err);
        }
      },
      modal: {
        ondismiss: async () => {
          if (settled) return;
          settled = true;
          try {
            await api.markPaymentFailedOrCancelled({
              applicationId: orderData.applicationId,
              status: 'Cancelled',
              reason: 'User closed Razorpay Checkout modal'
            });
          } catch (_) {}
          reject(new Error('Payment was cancelled before completion. No verification code was generated.'));
        }
      }
    });

    rzp.on('payment.failed', async (response) => {
      if (settled) return;
      settled = true;
      const reason = response?.error?.description || response?.error?.reason || 'Payment failed at gateway';
      try {
        await api.markPaymentFailedOrCancelled({
          applicationId: orderData.applicationId,
          status: 'Failed',
          reason
        });
      } catch (_) {}
      reject(new Error(`Payment failed: ${reason}. No verification code was generated.`));
    });

    rzp.open();
  });
};
