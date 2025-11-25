const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Item = require("./models/Item");

// Load environment variables
dotenv.config();

/**
 * Seed Database with Sample Items
 * This script populates the database with sample data for testing
 */

const items = [
  {
    title: "Learn React",
    description:
      "Master React.js fundamentals including hooks, context, and component lifecycle",
  },
  {
    title: "Build REST API",
    description:
      "Create a RESTful API with Node.js and Express with proper routing and error handling",
  },
  {
    title: "Study MongoDB",
    description:
      "Understand NoSQL databases, Mongoose ODM, and database design patterns",
  },
  {
    title: "Deploy Application",
    description:
      "Learn deployment strategies for MERN stack applications on cloud platforms",
  },
  {
    title: "Write Tests",
    description:
      "Implement unit and integration tests using Jest and React Testing Library",
  },
];

/**
 * Connect to database and seed data
 */
const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected...");

    // Clear existing data
    await Item.deleteMany();
    console.log("Existing items deleted...");

    // Insert sample data
    await Item.insertMany(items);
    console.log("Sample items added successfully!");

    // Exit process
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run seeder
seedData();
