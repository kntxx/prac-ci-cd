import { useState, useEffect } from "react";
import { getAllItems, deleteItem } from "../services/api";
import ItemCard from "../components/ItemCard";
import Spinner from "../components/Spinner";

/**
 * Home Page Component
 * Displays list of all items with delete functionality
 */
function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch all items on component mount
   */
  useEffect(() => {
    fetchItems();
  }, []);

  /**
   * Fetch items from API
   */
  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllItems();
      setItems(data.data);
    } catch (err) {
      setError(
        "Failed to fetch items. Please make sure the server is running."
      );
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle item deletion
   * @param {string} id - Item ID to delete
   */
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteItem(id);
        // Remove deleted item from state
        setItems(items.filter((item) => item._id !== id));
      } catch (err) {
        alert("Failed to delete item");
        console.error("Error deleting item:", err);
      }
    }
  };

  // Loading state
  if (loading) {
    return <Spinner />;
  }

  // Error state
  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">All Items</h1>
        <p className="text-gray-600">Manage your items collection</p>
      </div>

      {/* Items Grid */}
      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            No items found. Create your first item!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
