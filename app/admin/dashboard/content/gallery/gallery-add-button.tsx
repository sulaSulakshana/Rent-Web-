"use client";

import { useState } from "react";
import GalleryForm from "./gallery-form";

export default function GalleryAddButton() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <span className="text-lg leading-none">+</span>
          Add Construction Equipment
        </button>
      </div>

      {showForm && (
        <GalleryForm onClose={() => setShowForm(false)} />
      )}
    </>
  );
}
