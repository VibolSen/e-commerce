import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  const filePath = path.join(__dirname, 'seed_data.ts');
  if (!fs.existsSync(filePath)) {
    console.warn("Product constants file not found at " + filePath + ". Using fallback data.");
    await seedFallbacks();
    return;
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');

  // Regex to extract the const product = [...] array
  const arrayRegex = /const\s+product\s*:\s*producttype\[\]\s*=\s*([\s\S]*?)\n\]/;
  const match = fileContent.match(arrayRegex);
  
  let products: any[] = [];

  if (match) {
    // Reconstruct the array string into an evaluatable form by cleaning TS types
    let arrayStr = match[1] + "\n]";
    // Remove export keywords and types
    try {
      const evalCode = `const product = ${arrayStr}; module.exports = product;`;
      const tempModulePath = path.join(__dirname, 'temp_products.js');
      fs.writeFileSync(tempModulePath, evalCode);
      products = require('./temp_products.js');
      // Clean up temp file
      if (fs.existsSync(tempModulePath)) {
        fs.unlinkSync(tempModulePath);
      }
    } catch (err) {
      console.error("VM evaluation failed, parsing manually:", err);
    }
  }

  if (!products || products.length === 0) {
    console.warn("Failed to extract products dynamically. Seeding fallback items.");
    await seedFallbacks();
    return;
  }

  console.log(`Successfully parsed ${products.length} products from frontend. Seeding database...`);

  // Clear existing
  const deleteRes = await prisma.product.deleteMany({});
  console.log(`Deleted ${deleteRes.count} existing products.`);

  // Insert products
  let count = 0;
  for (const item of products) {
    await prisma.product.create({
      data: {
        productId: Number(item.id),
        src: String(item.src),
        subtitle: String(item.subtitle),
        title: String(item.title),
        price: Number(item.price),
        qty: Number(item.qty || 1),
        discription: String(item.discription || ''),
      }
    });
    count++;
  }

  console.log(`Successfully seeded ${count} products.`);
}

async function seedFallbacks() {
  await prisma.product.deleteMany({});
  await prisma.product.create({
    data: {
      productId: 1,
      src: "/images/product/1.headphone.png",
      subtitle: "Extra Bas",
      title: "Head phone",
      price: 110,
      qty: 1,
      discription: "Headphones are personal audio devices worn over the ears...",
    }
  });
  console.log("Seeded fallback product.");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
