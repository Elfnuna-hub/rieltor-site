import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'
import { getPropertyUploadDir } from '../config/uploadPaths.js'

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

	const uploadDir = getPropertyUploadDir(propertyId)
	await fs.mkdir(uploadDir, { recursive: true })
	const filePath = path.join(uploadDir, imageName)

	let optimizedBuffer

	try {
		optimizedBuffer = await sharp(imageBuffer, {
			limitInputPixels: 60_000_000
		})
			.rotate()
			.resize({
				width: 1920,
				height: 1920,
				fit: 'inside',
				withoutEnlargement: true
			})
			.webp({
				quality: 80
			})
			.toBuffer()
	} catch {
		const error = new Error(
			'Invalid image or image dimensions exceed the allowed limit'
		)
		error.code = 'INVALID_FILE_FORMAT'
		throw error
	}

	await fs.writeFile(filePath, optimizedBuffer)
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
