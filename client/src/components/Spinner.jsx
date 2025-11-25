/**
 * Spinner Component
 * Loading spinner for async operations
 */
function Spinner() {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
    </div>
  );
}

export default Spinner;
