import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const uploadsDir = path.resolve(__dirname, '../../uploads')

const getPropertyUploadDir = propertyId => {
	return path.join(uploadsDir, 'properties', String(propertyId))
}

export { uploadsDir, getPropertyUploadDir }