import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Project from '../models/Project.js';
import AdminUser from '../models/AdminUser.js';
import ContactMessage from '../models/ContactMessage.js';
import { seedProjects } from '../data/seedProjects.js';

dotenv.config();

const seed = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
  console.log(`[Seed Script] Connecting to database at: ${uri}`);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('[Seed Script] Connected to MongoDB.');

    // 1. Seed Projects
    console.log('[Seed Script] Clearing existing projects...');
    await Project.deleteMany({});

    console.log(`[Seed Script] Inserting ${seedProjects.length} initial projects...`);
    await Project.insertMany(seedProjects);
    console.log('[Seed Script] Projects seeded successfully.');

    // 2. Seed Admin User
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@portfolio.local').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminSecurePass123!';

    console.log(`[Seed Script] Configuring initial admin user (${adminEmail})...`);
    await AdminUser.deleteMany({ email: adminEmail });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(adminPassword, salt);

    await AdminUser.create({
      username: 'admin',
      email: adminEmail,
      passwordHash,
      role: 'admin'
    });
    console.log('[Seed Script] Admin user created successfully.');

    // 3. Optional initial sample message
    const messageCount = await ContactMessage.countDocuments();
    if (messageCount === 0) {
      await ContactMessage.create({
        name: 'Sarah Connor',
        email: 'sarah@example.com',
        subject: 'Collaboration inquiry',
        message: 'Hello! I reviewed your projects and would like to connect regarding an engineering role.',
        isRead: false,
        ipAddress: '127.0.0.1'
      });
      console.log('[Seed Script] Sample contact message created.');
    }

    console.log('----------------------------------------------------');
    console.log('✓ Database seeding completed successfully!');
    console.log(`Admin Email:    ${adminEmail}`);
    console.log(`Admin Password: [Provided in .env / ADMIN_PASSWORD]`);
    console.log('----------------------------------------------------');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('[Seed Script Error]:', error.message);
    process.exit(1);
  }
};

seed();
