import express from 'express'
import {
	createProperty,
	deleteProperty,
	getPropertyById,
	updateProperty,
	uploadPhotos
} from '../controllers/propertyController.js'
import { getProperties } from '../controllers/propertyQueryController.js'
import upload from '../middleware/upload.js'
import validateId from '../middleware/validateId.js'
import validateProperty from '../middleware/validateProperty.js'
import validatePropertyQuery from '../middleware/validatePropertyQuery.js'
const router = express.Router()

router.get('/', validatePropertyQuery, getProperties)

router.get('/:id', validateId, getPropertyById)

router.post('/', validateProperty, createProperty)

router.patch('/:id', validateId, validateProperty, updateProperty)




router.delete('/:id', validateId, deleteProperty)

router.post('/:id/images', validateId, upload.array('images', 10), uploadPhotos)

export default router
