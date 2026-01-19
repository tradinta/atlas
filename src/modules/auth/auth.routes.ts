import express from 'express';
import { validate } from '../../middlewares/validate';
import * as authValidation from './auth.validation';
import * as authController from './auth.controller';

const router = express.Router();

router.post('/register', validate(authValidation.register), authController.register);
router.post('/login', validate(authValidation.login), authController.login);

export default router;
