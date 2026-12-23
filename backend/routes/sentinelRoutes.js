/**
 * SentinelOps Phase 2 API Routes
 */

const express = require('express');
const router = express.Router();
const sentinelController = require('../controllers/sentinelController');
const { verifyCollectorAuth } = require('../middleware/sentinelAuthMiddleware');
const { authMiddleware } = require('../middleware/authMiddleware');

// Machine-to-Machine Collector Ingestion endpoint (protected with collector auth and TLS checks)
router.post('/ingest', verifyCollectorAuth, sentinelController.ingestTelemetry);

// Protected Sentrix / SentinelOps Dashboard Endpoints (require authenticated session)
router.get('/pipeline/status', authMiddleware, sentinelController.getPipelineStatus);
router.get('/egress-proofs', authMiddleware, sentinelController.getEgressProofs);
router.get('/audit-events', authMiddleware, sentinelController.getAuditEvents);

// Collector Connection & Lifecycle Management (scoped to authenticated user's tenant)
router.get('/collectors/connection', authMiddleware, sentinelController.getCollectorConnection);
router.post('/collectors/heartbeat', authMiddleware, sentinelController.sendHeartbeat);
router.post('/collectors/rotate', authMiddleware, sentinelController.rotateCollectorCredentials);
router.post('/collectors/revoke', authMiddleware, sentinelController.revokeCollector);
router.post('/collectors/reactivate', authMiddleware, sentinelController.reactivateCollector);

// Privacy Policies & Allow-Lists (scoped to authenticated user's tenant)
router.get('/policies', authMiddleware, sentinelController.getPolicies);
router.put('/policies/:policyId', authMiddleware, sentinelController.updatePolicy);

// Working Demonstration Simulations (scoped to authenticated user's tenant)
router.post('/simulation/run', authMiddleware, sentinelController.runSimulation);

module.exports = router;
