import express from 'express'
import { deleteUser, getAllUser, getSingleUser, updateUser } from '../Controllers/userController.js'
const router = express.Router()

import { verifyAdmin, verifyUser } from '../Utils/verifyToken.js'

// update User
router.put('/:id', verifyUser, updateUser)

// delete User
router.delete('/:id', verifyUser, deleteUser)

// get single User
router.get('/:id', verifyUser , getSingleUser)

// get All User
router.get('/', verifyAdmin, getAllUser)

export default router