import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import AddItem from "../pages/AddItem";
import * as api from "../services/api";

// Mock the API module
jest.mock("../services/api");

// Mock useNavigate
const mockedNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

/**
 * Helper function to render component with Router
 */
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("AddItem Component", () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  /**
   * Test: Should render form with all fields
   */
  it("renders form with title and description fields", () => {
    renderWithRouter(<AddItem />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create item/i })
    ).toBeInTheDocument();
  });

  /**
   * Test: Should update form fields on input
   */
  it("updates form fields when user types", () => {
    renderWithRouter(<AddItem />);

    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);

    fireEvent.change(titleInput, { target: { value: "Test Title" } });
    fireEvent.change(descriptionInput, {
      target: { value: "Test Description" },
    });

    expect(titleInput.value).toBe("Test Title");
    expect(descriptionInput.value).toBe("Test Description");
  });

  /**
   * Test: Should show error if fields are empty on submit
   */
  it("shows error when submitting empty form", async () => {
    renderWithRouter(<AddItem />);

    const submitButton = screen.getByRole("button", { name: /create item/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/please fill in all fields/i)
      ).toBeInTheDocument();
    });
  });

  /**
   * Test: Should call API and navigate on successful submit
   */
  it("calls API and navigates on successful form submission", async () => {
    // Mock successful API response
    api.createItem.mockResolvedValue({
      success: true,
      data: { _id: "123", title: "Test", description: "Test Desc" },
    });

    renderWithRouter(<AddItem />);

    // Fill form
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);

    fireEvent.change(titleInput, { target: { value: "Test Title" } });
    fireEvent.change(descriptionInput, {
      target: { value: "Test Description" },
    });

    // Submit form
    const submitButton = screen.getByRole("button", { name: /create item/i });
    fireEvent.click(submitButton);

    // Wait for API call and navigation
    await waitFor(() => {
      expect(api.createItem).toHaveBeenCalledWith({
        title: "Test Title",
        description: "Test Description",
      });
      expect(mockedNavigate).toHaveBeenCalledWith("/");
    });
  });

  /**
   * Test: Should display error message when API call fails
   */
  it("displays error message when API call fails", async () => {
    // Mock API rejection
    api.createItem.mockRejectedValue(new Error("API Error"));

    renderWithRouter(<AddItem />);

    // Fill and submit form
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: "Test" },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: "Test" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create item/i }));

    // Wait for error message
    await waitFor(() => {
      expect(screen.getByText(/failed to create item/i)).toBeInTheDocument();
    });
  });
});
