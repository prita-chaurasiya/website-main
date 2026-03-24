import { useState } from "react";

export default function Modals() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Modals</h2>

      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Open Modal
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-2">Modal Title</h3>
            <p className="mb-4">This is a modal example.</p>

            <button
              className="px-4 py-2 bg-red-600 text-white rounded"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
