const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../server");
const Item = require("../models/Item");

let mongoServer;

/**
 * Setup: Connect to in-memory MongoDB before tests
 */
beforeAll(async () => {
  // Close any existing connections
  await mongoose.disconnect();

  // Create in-memory MongoDB instance
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();

  await mongoose.connect(mongoUri);
});

/**
 * Cleanup: Clear database after each test
 */
afterEach(async () => {
  await Item.deleteMany({});
});

/**
 * Teardown: Disconnect and stop MongoDB after all tests
 */
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

/**
 * Test Suite: Item API Endpoints
 */
describe("Item API Endpoints", () => {
  /**
   * Test: GET /api/items - Get all items
   */
  describe("GET /api/items", () => {
    it("should return empty array when no items exist", async () => {
      const res = await request(app).get("/api/items");

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toEqual([]);
      expect(res.body.count).toBe(0);
    });

    it("should return all items", async () => {
      // Create test items
      await Item.create([
        { title: "Item 1", description: "Description 1" },
        { title: "Item 2", description: "Description 2" },
      ]);

      const res = await request(app).get("/api/items");

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBe(2);
      expect(res.body.count).toBe(2);
    });
  });

  /**
   * Test: POST /api/items - Create new item
   */
  describe("POST /api/items", () => {
    it("should create a new item", async () => {
      const newItem = {
        title: "Test Item",
        description: "Test Description",
      };

      const res = await request(app).post("/api/items").send(newItem);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(newItem.title);
      expect(res.body.data.description).toBe(newItem.description);
      expect(res.body.data).toHaveProperty("createdAt");
    });

    it("should fail without title", async () => {
      const newItem = {
        description: "Test Description",
      };

      const res = await request(app).post("/api/items").send(newItem);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail without description", async () => {
      const newItem = {
        title: "Test Item",
      };

      const res = await request(app).post("/api/items").send(newItem);

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  /**
   * Test: GET /api/items/:id - Get item by ID
   */
  describe("GET /api/items/:id", () => {
    it("should get a single item by ID", async () => {
      const item = await Item.create({
        title: "Test Item",
        description: "Test Description",
      });

      const res = await request(app).get(`/api/items/${item._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(item.title);
      expect(res.body.data._id).toBe(item._id.toString());
    });

    it("should return 404 for non-existent item", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).get(`/api/items/${fakeId}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  /**
   * Test: PUT /api/items/:id - Update item
   */
  describe("PUT /api/items/:id", () => {
    it("should update an existing item", async () => {
      const item = await Item.create({
        title: "Original Title",
        description: "Original Description",
      });

      const updatedData = {
        title: "Updated Title",
        description: "Updated Description",
      };

      const res = await request(app)
        .put(`/api/items/${item._id}`)
        .send(updatedData);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(updatedData.title);
      expect(res.body.data.description).toBe(updatedData.description);
    });

    it("should return 404 when updating non-existent item", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const updatedData = {
        title: "Updated Title",
        description: "Updated Description",
      };

      const res = await request(app)
        .put(`/api/items/${fakeId}`)
        .send(updatedData);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  /**
   * Test: DELETE /api/items/:id - Delete item
   */
  describe("DELETE /api/items/:id", () => {
    it("should delete an existing item", async () => {
      const item = await Item.create({
        title: "Test Item",
        description: "Test Description",
      });

      const res = await request(app).delete(`/api/items/${item._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify item is deleted
      const deletedItem = await Item.findById(item._id);
      expect(deletedItem).toBeNull();
    });

    it("should return 404 when deleting non-existent item", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).delete(`/api/items/${fakeId}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });
});
