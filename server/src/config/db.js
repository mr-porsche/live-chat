import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    mongoose.connection.on('connected', () => {
      console.log('MongoDB is Live');
    });
    await mongoose.connect(`${uri}/live-chat`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

export default connectDB;

// import mongoose from 'mongoose';

// const connectDB = async () => {
//   try {
//     const uri = process.env.MONGO_URI;
//     const NODE_ENV = process.env.NODE_ENV || 'development';

//     if (!uri) {
//       throw new Error('❌ MongoDB connection string is missing in .env (MONGO_URI)');
//     }

//     await mongoose.connect(uri, {
//       autoIndex: NODE_ENV !== 'production',
//     });

//     console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
//   } catch (err) {
//     console.error('❌ MongoDB connection failed:', err.message);
//     process.exit(1);
//   }

//   // Listeners for debugging
//   mongoose.connection.on('disconnected', () => {
//     console.warn('⚠️ MongoDB disconnected');
//   });

//   mongoose.connection.on('error', (err) => {
//     console.error('❌ MongoDB error:', err);
//   });
// };

// export default connectDB;
