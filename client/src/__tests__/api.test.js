import axios from "axios";
import * as api from "../services/api";

// Mock axios
jest.mock("axios");

describe("API Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  /**
   * Test: getAllItems
   */
  describe("getAllItems", () => {
    it("should fetch all items", async () => {
      const mockData = {
        success: true,
        data: [{ _id: "1", title: "Item 1", description: "Desc 1" }],
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await api.getAllItems();

      expect(axios.get).toHaveBeenCalledWith("/api/items");
      expect(result).toEqual(mockData);
    });
  });

  /**
   * Test: getItemById
   */
  describe("getItemById", () => {
    it("should fetch item by id", async () => {
      const mockData = {
        success: true,
        data: { _id: "1", title: "Item 1", description: "Desc 1" },
      };

      axios.get.mockResolvedValue({ data: mockData });

      const result = await api.getItemById("1");

      expect(axios.get).toHaveBeenCalledWith("/api/items/1");
      expect(result).toEqual(mockData);
    });
  });

  /**
   * Test: createItem
   */
  describe("createItem", () => {
    it("should create a new item", async () => {
      const newItem = { title: "New Item", description: "New Desc" };
      const mockData = {
        success: true,
        data: { _id: "123", ...newItem },
      };

      axios.post.mockResolvedValue({ data: mockData });

      const result = await api.createItem(newItem);

      expect(axios.post).toHaveBeenCalledWith("/api/items", newItem);
      expect(result).toEqual(mockData);
    });
  });

  /**
   * Test: updateItem
   */
  describe("updateItem", () => {
    it("should update an existing item", async () => {
      const itemId = "1";
      const updatedData = { title: "Updated", description: "Updated Desc" };
      const mockData = {
        success: true,
        data: { _id: itemId, ...updatedData },
      };

      axios.put.mockResolvedValue({ data: mockData });

      const result = await api.updateItem(itemId, updatedData);

      expect(axios.put).toHaveBeenCalledWith(
        `/api/items/${itemId}`,
        updatedData
      );
      expect(result).toEqual(mockData);
    });
  });

  /**
   * Test: deleteItem
   */
  describe("deleteItem", () => {
    it("should delete an item", async () => {
      const itemId = "1";
      const mockData = { success: true, data: {} };

      axios.delete.mockResolvedValue({ data: mockData });

      const result = await api.deleteItem(itemId);

      expect(axios.delete).toHaveBeenCalledWith(`/api/items/${itemId}`);
      expect(result).toEqual(mockData);
    });
  });
});
