import { PrismaClient } from '@prisma/client';
import express from 'express';

const app = express();
const router = express.Router();
const prisma = new PrismaClient();

app.use(express.json());


router.post('/', async (req, res) => {
    const { name, color, type, price } = req.body;
    const gravata = await prisma.gravata.create({
        data: {
            name,
            color,
            type,
            price: parseFloat(price),
        },
    });
    res.status(201).json(gravata);
}); 

router.get('/', async (req, res) => {
    const gravatas = await prisma.gravata.findMany();
    res.json(gravatas);
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, color, type, price } = req.body;
    const gravata = await prisma.gravata.update({
        where: { id: parseInt(id) },
        data: { 
            name,
            color,
            type,
            price: parseFloat(price),
            },  
        });
    res.json(gravata);
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.gravata.delete({
        where: { id: parseInt(id) },
    });
    res.json({ message: 'Gravata deletada' });
});

app.use('/gravatas', router);

app.get('/', (req, res) => {
  res.send('API Gravatas funcionando!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});