import { useState } from "react";

export default function DropdownButtons() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <h2>Dropdown Button</h2>

      <div className="dropdown">
        <button className="btn" onClick={() => setOpen(!open)}>
          Actions ▼
        </button>

        {open && (
          <ul className="dropdown-menu">
            <li>Edit</li>
            <li>Delete</li>
            <li>Share</li>
          </ul>
        )}
      </div>
    </div>
  );
}
