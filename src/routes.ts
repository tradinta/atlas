import express from 'express';
import authRoute from './modules/auth/auth.routes';
import tenantRoute from './modules/tenants/tenant.routes';
import projectRoute from './modules/projects/project.routes';
import { tenantMiddleware } from './middlewares/tenant';

const router = express.Router();

// Public routes (initially just for creating tenants or super-admin login if we had it)
// But wait, our auth requires tenant context usually?
// Register/Login in our controller requires tenantId.
// So we must have tenant middleware running on these too if we expect 'x-tenant-id'

router.use('/auth', tenantMiddleware, authRoute);
router.use('/tenants', tenantRoute);
router.use('/projects', tenantMiddleware, projectRoute);

export default router;
