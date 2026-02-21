import bcrypt from 'bcrypt';
import { connectDb } from './src/config/db.js';
import { User } from './src/models/User.js';

const seedAdmin = async () => {
  await connectDb();
  const email = 'admin@example.com';
  const password = 'admin123';

  const existing = await User.findOne({ email }).exec();
  if (existing) {
    console.log('Admin user already exists');
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ email, password: hashed, role: 'super_admin' });
  console.log(`✓ Admin user created: ${email} / ${password}`);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error('Seed failed', error);
  process.exit(1);
});
