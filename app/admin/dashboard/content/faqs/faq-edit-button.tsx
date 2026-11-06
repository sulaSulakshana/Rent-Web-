
"use client";

import { useState } from "react";
import { updateFAQAction } from "./actions";

type FAQEditButtonProps = {
  faq: {
    id: string;
    question: string;
    answer: string;
    category: string | null;
    sortOrder: number;
    isPublished: boolean;
  };
};

export default function FAQEditButton({
  faq,
}: FAQEditButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState(faq.question);
  const [answer, setAnswer] = useState(faq.answer);
  const [category, setCategory] = useState(faq.category || "");
  const [sortOrder, setSortOrder] = useState(
    String(faq.sortOrder)
  );
  const [isPublished, setIsPublished] = useState(
    faq.isPublished
  );
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    const order = Number(sortOrder);

    if (!question.trim() || !answer.trim()) {
      setError("Question and answer are required.");
      return;
    }

    if (!Number.isInteger(order) || order < 0) {
      setError("Display order must be a valid positive number.");
      return;
    }

    setIsSaving(true);

    try {
      await updateFAQAction(faq.id, {
        question: question.trim(),
        answer: answer.trim(),
        category: category.trim(),
        sortOrder: order,
        isPublished,
      });

      setIsOpen(false);
      window.location.reload();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update FAQ."
      );
    } finally {
      setIsSaving(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
      >
        Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Edit FAQ
              </h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-xl text-gray-500 hover:text-gray-900"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Question *
                </label>
                <input
                  required
                  maxLength={500}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Answer *
                </label>
                <textarea
                  required
                  rows={5}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category
                </label>
                <input
                  maxLength={120}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Display Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className={inputClass}
                />
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) =>
                    setIsPublished(e.target.checked)
                  }
                  className="h-4 w-4"
                />
                Publish this FAQ
              </label>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg border px-4 py-2 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
