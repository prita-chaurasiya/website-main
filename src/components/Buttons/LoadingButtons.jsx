export default function LoadingButtons() {
  return (
    <div className="p-6">
      <h2>Loading Buttons</h2>

      <button className="btn loading">
        <span className="spinner"></span>
        Loading...
      </button>
    </div>
  );
}
