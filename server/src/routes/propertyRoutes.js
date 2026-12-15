import express from 'express'
import { getPropertyById, createProperty, updateProperty, deleteProperty } from '../controllers/propertyController.js'
import { getProperties } from '../controllers/propertyQueryController.js'
import validateId from '../middleware/validateId.js'
import validateProperty from '../middleware/validateProperty.js'
import validatePropertyQuery from '../middleware/validatePropertyQuery.js'
const router = express.Router()

router.get('/', validatePropertyQuery, getProperties)

router.get('/:id', validateId, getPropertyById)

router.post('/', validateProperty, createProperty)

router.patch('/:id', validateId, validateProperty, updateProperty)

router.delete('/:id', validateId, deleteProperty)

export default router
