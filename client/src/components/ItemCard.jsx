import { Link } from "react-router-dom";

/**
 * ItemCard Component
 * Displays a single item with edit and delete actions
 *
 * @param {Object} item - Item object with title, description, etc.
 * @param {Function} onDelete - Callback function to handle delete action
 */
function ItemCard({ item, onDelete }) {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="card">
      {/* Item Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>

      {/* Item Description */}
      <p className="text-gray-600 mb-4">{item.description}</p>

      {/* Created Date */}
      <p className="text-sm text-gray-500 mb-4">
        Created: {formatDate(item.createdAt)}
      </p>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <Link to={`/edit/${item._id}`} className="btn-primary text-sm">
          Edit
        </Link>
        <button
          onClick={() => onDelete(item._id)}
          className="btn-danger text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
