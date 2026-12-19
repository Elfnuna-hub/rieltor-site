import express from 'express'
import {
	archiveProperty,
	createProperty,
	deleteProperty,
	getPropertyById,
	restoreProperty,
	updateProperty
} from '../controllers/propertyController.js'
import {
	deletePropertyImage,
	reorderPropertyImages,
	uploadPhotos
} from '../controllers/propertyImageController.js'
import { getProperties } from '../controllers/propertyQueryController.js'
import upload from '../middleware/upload.js'
import uploadError from '../middleware/uploadError.js'
import validateId from '../middleware/validateId.js'
import validateProperty from '../middleware/validateProperty.js'
import validatePropertyQuery from '../middleware/validatePropertyQuery.js'
const router = express.Router()

// Card routing
router.get('/', validatePropertyQuery, getProperties)

router.get('/:id', validateId, getPropertyById)

router.post('/', validateProperty, createProperty)

router.patch('/:id/restore', validateId, restoreProperty)

router.patch('/:id', validateId, validateProperty, updateProperty)

router.patch('/:id/archive', validateId, archiveProperty)

router.delete('/:id', validateId, deleteProperty)

// Card Images
router.post(
	'/:id/images',
	validateId,
	upload.array('images', 10),
	uploadPhotos,
	uploadError
)

router.patch('/:id/images/reorder', validateId, reorderPropertyImages)

router.delete('/:id/images/:imageId', validateId, deletePropertyImage)

export default router
