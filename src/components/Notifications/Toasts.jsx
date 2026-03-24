import { useState } from "react";

export default function Toasts() {
    const [show, setShow] = useState(false);

    return (
        <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Toasts</h2>

            <button
                onClick={() => {
                    setShow(true);
                    setTimeout(() => setShow(false), 3000);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded"
            >
                Show Toast
            </button>

            {show && (
                <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-4 py-3 rounded shadow">
                    This is a toast message!
                </div>
            )}
        </div>
    );
}
