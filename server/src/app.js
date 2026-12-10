import express from 'express'
import propertyRoutes from './routes/propertyRoutes.js';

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

export default app
