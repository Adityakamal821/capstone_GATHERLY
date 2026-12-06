
import mongoose from 'mongoose';
import dns from 'node:dns';

// Use public DNS resolvers for MongoDB Atlas SRV lookups.
const dnsServers = (process.env.DNS_SERVERS || '8.8.8.8,1.1.1.1')
  .split(',')
  .map(server => server.trim())
  .filter(Boolean);

dns.setServers(dnsServers);

export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Add it to Backend/.env');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 20000,
    connectTimeoutMS: 15000,
  });

  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}
