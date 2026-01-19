import express from 'express';
import { validate } from '../../middlewares/validate';
import * as tenantController from './tenant.controller';
import { createTenantSchema } from './tenant.validation';

const router = express.Router();

router.post('/', validate(createTenantSchema), tenantController.createTenant);
router.get('/', tenantController.getTenants);
router.get('/:slug', tenantController.getTenant);

export default router;
