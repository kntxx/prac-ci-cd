import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import * as api from "../services/api";

// Mock the API module
jest.mock("../services/api");

/**
 * Helper function to render component with Router
 */
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("Home Component", () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  /**
   * Test: Should render loading spinner initially
   */
  it("renders loading spinner initially", () => {
    // Mock API to never resolve
    api.getAllItems.mockImplementation(() => new Promise(() => {}));

    renderWithRouter(<Home />);

    // Check for spinner (you can adjust this based on your spinner implementation)
    expect(
      screen.getByRole("status", { hidden: true }) ||
        document.querySelector(".animate-spin")
    ).toBeInTheDocument();
  });

  /**
   * Test: Should display items when API call succeeds
   */
  it("displays items when API call succeeds", async () => {
    // Mock API response
    const mockItems = [
      {
        _id: "1",
        title: "Test Item 1",
        description: "Test Description 1",
        createdAt: new Date().toISOString(),
      },
      {
        _id: "2",
        title: "Test Item 2",
        description: "Test Description 2",
        createdAt: new Date().toISOString(),
      },
    ];

    api.getAllItems.mockResolvedValue({
      success: true,
      data: mockItems,
    });

    renderWithRouter(<Home />);

    // Wait for items to be displayed
    await waitFor(() => {
      expect(screen.getByText("Test Item 1")).toBeInTheDocument();
      expect(screen.getByText("Test Item 2")).toBeInTheDocument();
    });
  });

  /**
   * Test: Should display error message when API call fails
   */
  it("displays error message when API call fails", async () => {
    // Mock API to reject
    api.getAllItems.mockRejectedValue(new Error("API Error"));

    renderWithRouter(<Home />);

    // Wait for error message
    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch items/i)).toBeInTheDocument();
    });
  });

  /**
   * Test: Should display "No items found" when array is empty
   */
  it('displays "No items found" message when no items exist', async () => {
    // Mock API with empty array
    api.getAllItems.mockResolvedValue({
      success: true,
      data: [],
    });

    renderWithRouter(<Home />);

    // Wait for empty message
    await waitFor(() => {
      expect(screen.getByText(/No items found/i)).toBeInTheDocument();
    });
  });
});
