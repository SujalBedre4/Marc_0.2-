#!/usr/bin/env node
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./UserData/UserSchema.js";
import users from "./UserData/UserSeed.js";
import Product from "./Products/Products.js";
import Order from "./Orders/OrderProduct.js";
import Connection from "../Connection/MongoDB.js";
import colors from "colors";

dotenv.config();

// Configure mongoose with longer timeouts and better settings
mongoose.set('bufferCommands', false);

// Connect to MongoDB with extended timeouts
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 60000, // 60 seconds
      socketTimeoutMS: 60000, // 60 seconds
      connectTimeoutMS: 60000, // 60 seconds
      maxPoolSize: 10,
      minPoolSize: 5,
      bufferCommands: false,
    });
    console.log('MongoDB connected successfully'.green);
  } catch (error) {
    console.log(`MongoDB connection error: ${error.message}`.red);
    process.exit(1);
  }
};

// Function to delete all documents in a collection using cursor and batch processing
const deleteAllDocuments = async (model) => {
  const collection = model.collection;
  let deletedCount = 0;
  const batchSize = 1000;
  let batch = [];

  console.log(`Starting deletion for ${model.modelName}...`.yellow);

  const processBatch = async () => {
    if (batch.length > 0) {
      await collection.deleteMany({ _id: { $in: batch } });
      deletedCount += batch.length;
      console.log(
        `Deleted ${deletedCount} documents from ${model.modelName}...`.yellow
      );
      batch = [];
    }
  };

  // Use cursor iteration with proper async/await
  const cursor = collection.find({});
  
  try {
    // Method 1: Using for await...of (recommended)
    for await (const doc of cursor) {
      batch.push(doc._id);
      if (batch.length === batchSize) {
        await processBatch();
      }
    }
    
    // Alternative Method 2: Using cursor.next() in a loop
    /*
    let doc;
    while ((doc = await cursor.next()) !== null) {
      batch.push(doc._id);
      if (batch.length === batchSize) {
        await processBatch();
      }
    }
    */
    
    // Delete any remaining documents in the last batch
    await processBatch();
    
    console.log(
      `Successfully deleted ${deletedCount} documents from ${model.modelName}.`
        .green
    );
  } finally {
    await cursor.close();
  }
};

// Enhanced deletion function with better error handling and retries
const deleteAllDocumentsSimple = async (model, retries = 3) => {
  console.log(`Starting deletion for ${model.modelName}...`.yellow);
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // Check if collection exists first
      const collections = await mongoose.connection.db.listCollections().toArray();
      const collectionExists = collections.some(col => col.name === model.collection.collectionName);
      
      if (!collectionExists) {
        console.log(`Collection ${model.collection.collectionName} doesn't exist, skipping...`.yellow);
        return;
      }

      // Get count first to see if there's anything to delete
      const count = await model.countDocuments({});
      
      if (count === 0) {
        console.log(`No documents to delete in ${model.modelName}`.yellow);
        return;
      }

      console.log(`Found ${count} documents in ${model.modelName}, deleting...`.yellow);
      
      // Use the native MongoDB driver for more control
      const result = await model.collection.deleteMany({}, {
        maxTimeMS: 120000 // 2 minutes timeout
      });
      
      console.log(
        `Successfully deleted ${result.deletedCount} documents from ${model.modelName}.`
          .green
      );
      return; // Success, exit retry loop
      
    } catch (error) {
      console.log(`Attempt ${attempt} failed for ${model.modelName}: ${error.message}`.red);
      
      if (attempt === retries) {
        // If this is the last attempt, try dropping the collection
        try {
          console.log(`Final attempt: dropping collection ${model.collection.collectionName}...`.yellow);
          await model.collection.drop();
          console.log(`Collection ${model.collection.collectionName} dropped successfully.`.green);
          return;
        } catch (dropError) {
          console.log(`Failed to drop collection: ${dropError.message}`.red);
          throw new Error(`All deletion attempts failed for ${model.modelName}: ${error.message}`);
        }
      }
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
};

// Import data with better error handling
const importData = async () => {
  try {
    // Connect to database first
    await connectDB();
    
    console.log("Starting data import...".blue);

    // Delete existing data with retries
    await deleteAllDocumentsSimple(Order);
    await deleteAllDocumentsSimple(Product);
    await deleteAllDocumentsSimple(User);

    // Insert users with error handling
    console.log("Inserting users...".blue);
    const createdUsers = await User.insertMany(users, { 
      ordered: false, // Continue on error
      maxTimeMS: 60000 // 1 minute timeout
    });
    const adminUser = createdUsers[0]._id;
    console.log(`${createdUsers.length} users inserted successfully.`.green);

    // Insert products with admin user reference
    console.log("Inserting products...".blue);
    const sampleProducts = users.map((product) => ({
      ...product,
      User: adminUser,
    }));
    
    const createdProducts = await Product.insertMany(sampleProducts, { 
      ordered: false,
      maxTimeMS: 60000
    });
    console.log(`${createdProducts.length} products inserted successfully.`.green);
    console.log("Data imported successfully!".green.bold);
    
  } catch (error) {
    console.log(`Error during data import: ${error.message}`.red.bold);
    console.log(`Stack trace: ${error.stack}`.red);
    process.exit(1);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed.'.blue);
    process.exit(0);
  }
};

// Destroy data with better error handling
const dataDestroy = async () => {
  try {
    // Connect to database first
    await connectDB();
    
    console.log("Starting data destruction...".blue);
    
    // Delete data with retries
    await deleteAllDocumentsSimple(Order);
    await deleteAllDocumentsSimple(Product);
    await deleteAllDocumentsSimple(User);
    
    console.log("Data destroyed successfully!".red.bold);
  } catch (error) {
    console.log(`Error during data destruction: ${error.message}`.red.bold);
    console.log(`Stack trace: ${error.stack}`.red);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed.'.blue);
    process.exit(0);
  }
};

// CLI argument handling
if (process.argv[2] === "-i") {
  importData();
} else if (process.argv[2] === "-d") {
  dataDestroy();
} else {
  console.log(
    "Invalid argument. Use '-i' to import data or '-d' to destroy data.".red
  );
  process.exit(1);
}