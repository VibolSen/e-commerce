import { Router, Request, Response } from 'express';
import prisma from '../prisma';

const router = Router();

// GET /api/products (and GET /api/products?id=...)
router.get('/', async (req: Request, res: Response) => {
  try {
    const { id } = req.query;

    if (id) {
      // Find a single product by productId (which matches frontend mock IDs)
      const product = await prisma.product.findUnique({
        where: { productId: Number(id) }
      });

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      return res.json(product);
    }

    // Otherwise return all products
    const products = await prisma.product.findMany({
      orderBy: { productId: 'asc' }
    });
    return res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return res.status(500).json({ error: 'Server error while fetching products' });
  }
});

// GET /api/products/:id (alternative route for single product lookup)
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    
    // We try to search by custom productId (number) first, or database ObjectId
    let product = null;
    if (!isNaN(Number(id))) {
      product = await prisma.product.findUnique({
        where: { productId: Number(id) }
      });
    } else {
      product = await prisma.product.findUnique({
        where: { id }
      });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return res.status(500).json({ error: 'Server error while fetching product' });
  }
});

// POST /api/products (Create a product)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { src, subtitle, title, price, qty, discription } = req.body;

    if (!src || !title || price === undefined) {
      return res.status(400).json({ error: 'Source, title, and price are required' });
    }

    // Determine the next productId (increment existing max productId)
    const maxProduct = await prisma.product.findFirst({
      orderBy: { productId: 'desc' }
    });
    const nextProductId = maxProduct ? maxProduct.productId + 1 : 1;

    const newProduct = await prisma.product.create({
      data: {
        productId: nextProductId,
        src,
        subtitle: subtitle || '',
        title,
        price: Number(price),
        qty: Number(qty || 1),
        discription: discription || ''
      }
    });

    return res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    return res.status(500).json({ error: 'Server error while creating product' });
  }
});

// PUT /api/products/:id (Update product)
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { src, subtitle, title, price, qty, discription } = req.body;

    const updateData: any = {};
    if (src !== undefined) updateData.src = src;
    if (subtitle !== undefined) updateData.subtitle = subtitle;
    if (title !== undefined) updateData.title = title;
    if (price !== undefined) updateData.price = Number(price);
    if (qty !== undefined) updateData.qty = Number(qty);
    if (discription !== undefined) updateData.discription = discription;

    let updatedProduct;
    if (!isNaN(Number(id))) {
      updatedProduct = await prisma.product.update({
        where: { productId: Number(id) },
        data: updateData
      });
    } else {
      updatedProduct = await prisma.product.update({
        where: { id },
        data: updateData
      });
    }

    return res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    return res.status(500).json({ error: 'Server error while updating product' });
  }
});

// DELETE /api/products/:id (Delete product)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    if (!isNaN(Number(id))) {
      await prisma.product.delete({
        where: { productId: Number(id) }
      });
    } else {
      await prisma.product.delete({
        where: { id }
      });
    }

    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return res.status(500).json({ error: 'Server error while deleting product' });
  }
});

export default router;
