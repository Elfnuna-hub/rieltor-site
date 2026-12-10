import express from 'express'
import errorHandler from './middleware/errorHandler.js'
import propertyRoutes from './routes/propertyRoutes.js'

const app = express()
app.use(express.json())
app.use('/api/properties', propertyRoutes)

app.get('/', (req, res) => {
	res.json({
		message: 'Welcome to rieltor API!',
		status: 'success',
		project: 'Rieltor Myrhorod'
	})
})

app.use((req, res) => {
	res.status(404).json({
		message: 'Route not found',
		status: 'error'
	})
})

app.use(errorHandler)

export default app
