import express from 'express';
import { validate } from '../../middlewares/validate';
import { auth } from '../../middlewares/auth';
import * as projectController from './project.controller';
import * as projectValidation from './project.validation';

const router = express.Router();

router
    .route('/')
    .post(auth(), validate(projectValidation.createProject), projectController.createProject)
    .get(auth(), validate(projectValidation.getProjects), projectController.getProjects);

router
    .route('/:projectId')
    .get(auth(), projectController.getProject)
    .patch(auth(), validate(projectValidation.updateProject), projectController.updateProject)
    .delete(auth(), projectController.deleteProject);

export default router;
