import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getItemById, updateItem } from "../services/api";
import Spinner from "../components/Spinner";

/**
 * EditItem Page Component
 * Form for editing an existing item
 */
function EditItem() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch item data on component mount
   */
  useEffect(() => {
    fetchItem();
  }, [id]);

  /**
   * Fetch item by ID
   */
  const fetchItem = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getItemById(id);
      setFormData({
        title: data.data.title,
        description: data.data.description,
      });
    } catch (err) {
      setError("Failed to fetch item. It may not exist.");
      console.error("Error fetching item:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle input changes
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /**
   * Handle form submission
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.title || !formData.description) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await updateItem(id, formData);
      // Redirect to home page on success
      navigate("/");
    } catch (err) {
      setError("Failed to update item. Please try again.");
      console.error("Error updating item:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return <Spinner />;
  }

  // Error state (item not found)
  if (error && !formData.title) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
          {error}
        </div>
        <button onClick={() => navigate("/")} className="btn-secondary mt-4">
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Item</h1>
        <p className="text-gray-600">Update item information</p>
      </div>

      {/* Form Card */}
      <div className="card">
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Title Field */}
          <div className="mb-6">
            <label htmlFor="title" className="label">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter item title"
              maxLength="100"
            />
          </div>

          {/* Description Field */}
          <div className="mb-6">
            <label htmlFor="description" className="label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter item description"
              rows="5"
              maxLength="500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Updating..." : "Update Item"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditItem;
