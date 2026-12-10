import prisma from './src/config/prisma.js';

try {
    const properties = await prisma.property.findMany();

    console.log('Properties from database:');
    console.log(properties);
} catch (error) {
    console.error('Database error:', error);
} finally {
    await prisma.$disconnect();
}