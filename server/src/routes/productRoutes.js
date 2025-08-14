import express from 'express';
import mysql from '../utils/mysqlClient.js';
import mongodb from '../utils/mongodbClient.js';
import { encryptData } from '../utils/encryption.js';

const router = express.Router();

//  GET all MongoDB products
router.get('/mongodb-products', async (req, res) => {
  try {
    const products = await mongodb.product.findMany();
    const encrypted = encryptData(products);
    res.json({ encrypted });
  } catch (err) {
    res.status(500).json({ error: 'MongoDB fetch failed' });
  }
});

//  GET all MySQL products
router.get('/mysql-products', async (req, res) => {
  try {
    const products = await mysql.product.findMany();
    const encrypted = encryptData(products);
    res.json({ encrypted });
  } catch (err) {
    res.status(500).json({ error: 'MySQL fetch failed' });
  }
});

//  GET single MongoDB product by ID
router.get('/mongodb-products/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const product = await mongodb.product.findUnique({ where: { id } });
    if (!product) {
      return res.status(404).json({ error: 'MongoDB product not found' });
    }
    const encrypted = encryptData(product);
    res.json({ encrypted });
  } catch (err) {
    console.error('MongoDB fetch error:', err);
    res.status(500).json({ error: 'MongoDB product fetch failed' });
  }
});

//  GET single MySQL product by ID
router.get('/mysql-products/:id', async (req, res) => {
  try {
    const product = await mysql.product.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        reviews: true,
        tags: true,
        meta: true,
        dimensions: true,
        images: true,
      },
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const encrypted = encryptData(product);
    res.json({ encrypted });
  } catch (err) {
    console.error('MySQL product fetch failed:', err.message);
    res.status(500).json({ error: 'MySQL product fetch failed' });
  }
});

export default router;