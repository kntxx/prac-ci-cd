const express = require("express");
const router = express.Router();
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

/**
 * Routes for Item CRUD operations
 * Base path: /api/items
 */

// Get all items & Create new item
router.route("/").get(getItems).post(createItem);

// Get, Update, Delete single item by ID
router.route("/:id").get(getItemById).put(updateItem).delete(deleteItem);

module.exports = router;
