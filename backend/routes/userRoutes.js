import { Router } from 'express';
import { loginController, registerController } from '../controllers/userController.js';
const router = Router();
router.route("/login").post(loginController);
router.route("/register").post(registerController);
router.route("/add-to-activity");
router.route("/get-all-activity");
export default router;