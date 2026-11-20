
"use client";

import { useState } from "react";

type SectionFormProps = {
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
  onSave: (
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
  ) => Promise<void>;
  onCancel: () => void;
};

export default function SectionForm({
  section,
  onSave,
  onCancel,
}: SectionFormProps) {
  const [title, setTitle] = useState(section.title || "");
  const [subtitle, setSubtitle] = useState(section.subtitle || "");
  const [body, setBody] = useState(section.body || "");
  const isHeroSection = section.sectionKey === "hero";
  const storedVideoUrl = section.imageUrl
    ?.split(/[?#]/, 1)[0]
    .toLowerCase()
    .endsWith(".mp4");
  const [imageUrl, setImageUrl] = useState(
    isHeroSection
      ? storedVideoUrl
        ? section.imageUrl || ""
        : "/videos/hero.mp4"
      : section.imageUrl || ""
  );
  const [buttonText, setButtonText] = useState(
    section.buttonText || ""
  );
  const [buttonUrl, setButtonUrl] = useState(
    section.buttonUrl || ""
  );
  const [sortOrder, setSortOrder] = useState(
    String(section.sortOrder)
  );
  const [isVisible, setIsVisible] = useState(section.isVisible);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      await onSave(section.id, {
        title,
        subtitle,
        body,
        imageUrl,
        buttonText,
        buttonUrl,
        sortOrder: Number(sortOrder),
        isVisible,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save section."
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
          Section Key
        </label>
        <input
          value={section.sectionKey}
          disabled
          className={`${inputClass} bg-gray-100 text-gray-500`}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          maxLength={255}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Subtitle
        </label>
        <input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className={inputClass}
          maxLength={255}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Body / Description
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          {isHeroSection ? "Hero Video URL" : "Image URL"}
        </label>
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className={inputClass}
          placeholder={
            isHeroSection
              ? "/videos/hero.mp4 or https://example.com/video.mp4"
              : "https://example.com/image.jpg"
          }
        />
        {isHeroSection && (
          <div className="mt-3">
            <p className="mb-2 text-xs text-gray-500">
              Use a public MP4 URL. Leave the default path to use the current
              site video.
            </p>
            <video
              key={imageUrl}
              src={imageUrl || "/videos/hero.mp4"}
              controls
              muted
              playsInline
              preload="metadata"
              className="max-h-48 w-full rounded-lg bg-black object-contain"
            />
          </div>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Button Text
        </label>
        <input
          value={buttonText}
          onChange={(e) => setButtonText(e.target.value)}
          className={inputClass}
          maxLength={100}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Button URL
        </label>
        <input
          value={buttonUrl}
          onChange={(e) => setButtonUrl(e.target.value)}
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
          checked={isVisible}
          onChange={(e) => setIsVisible(e.target.checked)}
          className="h-4 w-4 rounded"
        />
        Show this section on the website
      </label>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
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
  );
}
