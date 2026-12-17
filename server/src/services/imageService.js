import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

const optimizeImage = async (imageBuffer, propertyId, imageName) => {
	const uploadDir = path.join('uploads', 'properties', String(propertyId))
	await fs.mkdir(uploadDir, { recursive: true })
	const filePath = path.join(uploadDir, imageName)

	await sharp(imageBuffer)
		.resize({
			width: 1920,
			height: 1920,
			fit: 'inside',
			withoutEnlargement: true
		})
		.webp({
			quality: 80
		})
		.toFile(filePath)

	return filePath
}

const deleteImageFile = async imagePath => {
	try {
		await fs.unlink(imagePath)
	} catch (error) {
		if (error.code !== 'ENOENT') {
			throw error
		}
	}
}

export { deleteImageFile }
export default optimizeImage
