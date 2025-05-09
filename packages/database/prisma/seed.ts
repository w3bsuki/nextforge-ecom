import { Condition, PrismaClient } from '../generated/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clean existing data
  console.log('Cleaning existing data...');
  await prisma.notification.deleteMany({});
  await prisma.message.deleteMany({});
  await prisma.userConversation.deleteMany({});
  await prisma.conversation.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.wishlistItem.deleteMany({});
  await prisma.wishlist.deleteMany({});
  await prisma.productTag.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});

  // Create categories
  console.log('Creating categories...');
  const womenCategory = await prisma.category.create({
    data: {
      name: 'Women',
      description: "Women's Clothing",
      slug: 'women',
      image: 'https://images.unsplash.com/photo-1525562723836-dca67a71d5f1',
    },
  });

  const menCategory = await prisma.category.create({
    data: {
      name: 'Men',
      description: "Men's Clothing",
      slug: 'men',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f',
    },
  });

  const kidsCategory = await prisma.category.create({
    data: {
      name: 'Kids',
      description: "Kid's Clothing",
      slug: 'kids',
      image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8',
    },
  });

  const shoesCategory = await prisma.category.create({
    data: {
      name: 'Shoes',
      description: 'Footwear',
      slug: 'shoes',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772',
    },
  });

  const accessoriesCategory = await prisma.category.create({
    data: {
      name: 'Accessories',
      description: 'Fashion Accessories',
      slug: 'accessories',
      image: 'https://images.unsplash.com/photo-1631534580431-84c0128acd6c',
    },
  });

  // Create users
  console.log('Creating users...');
  const personalUser = await prisma.user.create({
    data: {
      email: 'user@example.com',
      name: 'John Doe',
      username: 'johndoe',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36',
      bio: 'I love fashion and sustainability.',
      isVerified: true,
      isBusiness: false,
      location: 'New York, NY',
      phoneNumber: '555-123-4567',
    },
  });

  const businessUser = await prisma.user.create({
    data: {
      email: 'business@example.com',
      name: 'Jane Smith',
      username: 'fashionbrand',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
      bio: 'Sustainable fashion brand for all.',
      isVerified: true,
      isBusiness: true,
      businessName: 'EcoFashion',
      businessLogo:
        'https://images.unsplash.com/photo-1622133424840-7b408447d1a2',
      businessDescription:
        'Creating eco-friendly fashion for conscious consumers.',
      businessWebsite: 'https://ecofashion.example.com',
      location: 'Los Angeles, CA',
      phoneNumber: '555-987-6543',
    },
  });

  // Create products
  console.log('Creating products...');
  const womenDress = await prisma.product.create({
    data: {
      name: 'Summer Floral Dress',
      description: 'Beautiful floral dress perfect for summer days.',
      price: 49.99,
      images: [
        'https://images.unsplash.com/photo-1612336307429-8a898d10e223',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446',
      ],
      condition: Condition.NEW_WITH_TAGS,
      size: 'M',
      color: 'Blue',
      brand: 'EcoFashion',
      gender: 'Women',
      material: 'Cotton',
      isAvailable: true,
      isFeatured: true,
      seller: { connect: { id: businessUser.id } },
      category: { connect: { id: womenCategory.id } },
      tags: {
        create: [
          { name: 'summer' },
          { name: 'floral' },
          { name: 'dress' },
          { name: 'cotton' },
        ],
      },
    },
  });

  const menJacket = await prisma.product.create({
    data: {
      name: 'Vintage Denim Jacket',
      description: 'Classic denim jacket with a vintage wash.',
      price: 79.99,
      images: [
        'https://images.unsplash.com/photo-1551537482-f2075a1d41f2',
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0',
      ],
      condition: Condition.GENTLY_USED,
      size: 'L',
      color: 'Blue',
      brand: "Levi's",
      gender: 'Men',
      material: 'Denim',
      isAvailable: true,
      seller: { connect: { id: personalUser.id } },
      category: { connect: { id: menCategory.id } },
      tags: {
        create: [
          { name: 'denim' },
          { name: 'jacket' },
          { name: 'vintage' },
          { name: 'mens' },
        ],
      },
    },
  });

  const shoes = await prisma.product.create({
    data: {
      name: 'Nike Air Max Sneakers',
      description: 'Like new Nike Air Max sneakers, worn only once.',
      price: 120.0,
      images: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a',
        'https://images.unsplash.com/photo-1605348532760-6753d2c43329',
      ],
      condition: Condition.LIKE_NEW,
      size: '10',
      color: 'White/Red',
      brand: 'Nike',
      gender: 'Unisex',
      material: 'Synthetic',
      isAvailable: true,
      seller: { connect: { id: personalUser.id } },
      category: { connect: { id: shoesCategory.id } },
      tags: {
        create: [
          { name: 'nike' },
          { name: 'sneakers' },
          { name: 'airmax' },
          { name: 'shoes' },
        ],
      },
    },
  });

  const kidsOutfit = await prisma.product.create({
    data: {
      name: "Children's Summer Outfit",
      description: 'Adorable summer outfit for kids.',
      price: 35.0,
      salePrice: 29.99,
      onSale: true,
      images: [
        'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8',
        'https://images.unsplash.com/photo-1543269865-cbf427effbad',
      ],
      condition: Condition.NEW_WITH_TAGS,
      size: '6T',
      color: 'Yellow',
      brand: 'EcoFashion Kids',
      gender: 'Kids',
      material: 'Organic Cotton',
      isAvailable: true,
      seller: { connect: { id: businessUser.id } },
      category: { connect: { id: kidsCategory.id } },
      tags: {
        create: [
          { name: 'kids' },
          { name: 'summer' },
          { name: 'outfit' },
          { name: 'organic' },
        ],
      },
    },
  });

  const accessory = await prisma.product.create({
    data: {
      name: 'Vintage Leather Handbag',
      description: 'Beautiful vintage leather handbag in excellent condition.',
      price: 150.0,
      images: [
        'https://images.unsplash.com/photo-1559563458-527698bf5295',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa',
      ],
      condition: Condition.VINTAGE,
      brand: 'Unknown',
      gender: 'Women',
      material: 'Leather',
      isAvailable: true,
      seller: { connect: { id: personalUser.id } },
      category: { connect: { id: accessoriesCategory.id } },
      tags: {
        create: [
          { name: 'vintage' },
          { name: 'handbag' },
          { name: 'leather' },
          { name: 'accessories' },
        ],
      },
    },
  });

  // Create reviews
  console.log('Creating reviews...');
  await prisma.review.create({
    data: {
      product: { connect: { id: menJacket.id } },
      rating: 4.5,
      comment: 'Great quality jacket, exactly as described!',
      creator: { connect: { id: businessUser.id } },
      receiver: { connect: { id: personalUser.id } },
    },
  });

  await prisma.review.create({
    data: {
      product: { connect: { id: womenDress.id } },
      rating: 5.0,
      comment:
        'Beautiful dress! The fabric is high quality and it fits perfectly.',
      creator: { connect: { id: personalUser.id } },
      receiver: { connect: { id: businessUser.id } },
    },
  });

  // Create wishlist
  console.log('Creating wishlists...');
  const personalWishlist = await prisma.wishlist.create({
    data: {
      user: { connect: { id: personalUser.id } },
    },
  });

  await prisma.wishlistItem.create({
    data: {
      wishlist: { connect: { id: personalWishlist.id } },
      product: { connect: { id: womenDress.id } },
    },
  });

  // Create orders
  console.log('Creating orders...');
  const order = await prisma.order.create({
    data: {
      orderNumber: 'ORD-2023-001',
      user: { connect: { id: personalUser.id } },
      totalAmount: 49.99,
      status: 'DELIVERED',
      shippingAddress: '123 Main St, New York, NY 10001',
      shippingMethod: 'Standard Shipping',
      trackingNumber: 'TRK12345678',
      isPaid: true,
      paidAt: new Date(),
    },
  });

  await prisma.orderItem.create({
    data: {
      order: { connect: { id: order.id } },
      product: { connect: { id: womenDress.id } },
      seller: businessUser.id,
      name: 'Summer Floral Dress',
      price: 49.99,
      quantity: 1,
      totalPrice: 49.99,
    },
  });

  // Create conversation
  console.log('Creating conversations...');
  const conversation = await prisma.conversation.create({
    data: {
      participants: {
        create: [
          { user: { connect: { id: personalUser.id } } },
          { user: { connect: { id: businessUser.id } } },
        ],
      },
    },
  });

  await prisma.message.create({
    data: {
      conversation: { connect: { id: conversation.id } },
      sender: { connect: { id: personalUser.id } },
      content: 'Hi, is the Summer Floral Dress still available?',
    },
  });

  await prisma.message.create({
    data: {
      conversation: { connect: { id: conversation.id } },
      sender: { connect: { id: businessUser.id } },
      content: 'Yes, it is! Are you interested in purchasing it?',
    },
  });

  // Create notifications
  console.log('Creating notifications...');
  await prisma.notification.create({
    data: {
      user: { connect: { id: personalUser.id } },
      type: 'NEW_MESSAGE',
      title: 'New Message',
      message: 'You have a new message from EcoFashion.',
      isRead: false,
      data: { conversationId: conversation.id },
    },
  });

  await prisma.notification.create({
    data: {
      user: { connect: { id: businessUser.id } },
      type: 'NEW_ORDER',
      title: 'New Order Received',
      message: 'You have received a new order for Summer Floral Dress.',
      isRead: true,
      data: { orderId: order.id },
    },
  });

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
