
"use client";

import { useState } from "react";

type FAQFormProps = {
  onSubmit: (data: {
    question: string;
    answer: string;
    category: string;
    sortOrder: number;
    isPublished: boolean;
  }) => Promise<void>;
};

export default function FAQForm({ onSubmit }: FAQFormProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isPublished, setIsPublished] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (!question.trim() || !answer.trim()) {
      setError("Question and answer are required.");
      return;
    }

    const order = Number(sortOrder);

    if (!Number.isInteger(order) || order < 0) {
      setError("Display order must be a valid positive number.");
      return;
    }

    setIsSaving(true);

    try {
      await onSubmit({
        question: question.trim(),
        answer: answer.trim(),
        category: category.trim(),
        sortOrder: order,
        isPublished,
      });

      setQuestion("");
      setAnswer("");
      setCategory("");
      setSortOrder("0");
      setIsPublished(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save FAQ."
      );
    } finally {
      setIsSaving(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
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
          placeholder="Enter a frequently asked question"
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
          placeholder="Enter the answer"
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
          placeholder="General, Booking, Payments..."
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
          onChange={(e) => setIsPublished(e.target.checked)}
          className="h-4 w-4"
        />
        Publish this FAQ
      </label>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSaving ? "Saving..." : "Add FAQ"}
      </button>
    </form>
  );
}
