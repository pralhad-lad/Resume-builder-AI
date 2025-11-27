import express from 'express'
import { getUserById, getUserResumes, loginUser, registerUser } from '../controllers/userController.js'
import protect from '../middlewares/authMiddleware.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/me', protect, getUserById)  // changed route name only
userRouter.get('/resumes', protect, getUserResumes)

export default userRouter;
