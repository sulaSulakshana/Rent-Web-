
"use client";

import { useState } from "react";

import SectionForm from "./section-form";
import { updatePageSectionAction } from "./actions";

type SectionEditButtonProps = {
  pageId: string;
  section: {
    id: string;
    sectionKey: string;
    title: string | null;
    subtitle: string | null;
    body: string | null;
    imageUrl: string | null;
    buttonText: string | null;
    buttonUrl: string | null;
    sortOrder: number;
    isVisible: boolean;
  };
};

export default function SectionEditButton({
  pageId,
  section,
}: SectionEditButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSave(
    id: string,
    data: {
      title: string;
      subtitle: string;
      body: string;
      imageUrl: string;
      buttonText: string;
      buttonUrl: string;
      sortOrder: number;
      isVisible: boolean;
    }
  ) {
    await updatePageSectionAction(id, pageId, data);
    setMessage("Section updated successfully.");
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage("");
          setIsOpen(true);
        }}
        className="rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
      >
        Edit Section
      </button>

      {message && (
        <span className="sr-only" role="status">
          {message}
        </span>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Edit Section
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {section.sectionKey}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <SectionForm
                section={section}
                onSave={handleSave}
                onCancel={() => setIsOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
