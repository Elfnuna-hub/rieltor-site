import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

const optimizeImage = async (imageBuffer, propertyId, imageName) => {
	let metadata

	try {
		metadata = await sharp(imageBuffer, {
			limitInputPixels: 60_000_000
		}).metadata()
	} catch {
		const error = new Error(
			'Invalid image or image dimensions exceed the allowed limit'
		)
		error.code = 'INVALID_FILE_FORMAT'
		throw error
	}

	const allowedFormats = ['jpeg', 'png', 'webp']

	if (!allowedFormats.includes(metadata.format)) {
		const error = new Error(
			'Invalid image or image dimensions exceed the allowed limit'
		)
		error.code = 'INVALID_FILE_FORMAT'
		throw error
	}

	const uploadDir = path.join('uploads', 'properties', String(propertyId))
	await fs.mkdir(uploadDir, { recursive: true })
	const filePath = path.join(uploadDir, imageName)

	await sharp(imageBuffer, {
		limitInputPixels: 60_000_000
	})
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
