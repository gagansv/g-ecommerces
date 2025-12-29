const mongoose = require('mongoose');
const Product = require('./models/product'); // adjust path if file is elsewhere

// Use the same URI that your main server uses
mongoose.connect(
  'mongodb+srv://gavish9531:TNWqGYMHQ2VHbXIz@cluster0.apzqank.mongodb.net/Cluster0?retryWrites=true&w=majority',
  { useNewUrlParser: true, useUnifiedTopology: true }
);

const products = [
  {
    sku: 'SHO-001',
    name: 'Nike Running Shoes',
    imageUrl: 'https://example.com/nike-shoes.jpg',
    description: 'Lightweight and comfortable Nike running shoes for daily workouts.',
    quantity: 25,
    price: 4999,
    taxable: true,
    isActive: true
  },
  {
    sku: 'MOB-001',
    name: 'Samsung Galaxy Smartphone',
    imageUrl: 'https://example.com/samsung-mobile.jpg',
    description: 'Samsung smartphone with powerful performance and long-lasting battery.',
    quantity: 30,
    price: 15999,
    taxable: true,
    isActive: true
  },
  {
    sku: 'TSH-001',
    name: 'Casual Cotton T-Shirt',
    imageUrl: 'https://example.com/casual-tshirt.jpg',
    description: 'Soft and breathable casual cotton t-shirt for everyday wear.',
    quantity: 60,
    price: 699,
    taxable: false,
    isActive: true
  },
  {
    sku: 'SPT-001',
    name: 'Football',
    imageUrl: 'https://example.com/football.jpg',
    description: 'Durable football suitable for training and recreational play.',
    quantity: 40,
    price: 899,
    taxable: false,
    isActive: true
  }
];

async function seed() {
  try {
    await Product.deleteMany({});
    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
    }
    console.log('Seeded products');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
