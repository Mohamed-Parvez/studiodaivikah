import { CLOUDINARY_WIDGET_SCRIPT_URL } from "@/constants/cloudinary";
import type { CloudinaryGlobal, CloudinaryUploadResult } from "@/types";

/**
 * Ensures the Cloudinary Upload Widget v2 script is injected into `document.body`.
 * Safe to call repeatedly across admin managers without duplicating script tags.
 */
export function loadCloudinaryWidgetScript(): void {
  if (typeof document === "undefined") return;
  const existing = document.querySelector(
    `script[src="${CLOUDINARY_WIDGET_SCRIPT_URL}"]`
  );
  if (existing) return;

  const script = document.createElement("script");
  script.src = CLOUDINARY_WIDGET_SCRIPT_URL;
  script.async = true;
  document.body.appendChild(script);
}

/**
 * Opens the Cloudinary Upload Widget with the specified options and invokes `onSuccess`
 * with the uploaded asset's secure URL.
 */
export function openCloudinaryUploadWidget(
  options: Record<string, unknown>,
  onSuccess: (secureUrl: string) => void
): void {
  const cloudinary = (window as { cloudinary?: CloudinaryGlobal }).cloudinary;
  if (!cloudinary) return;

  const widget = cloudinary.createUploadWidget(
    options,
    (error: unknown, result: CloudinaryUploadResult) => {
      if (!error && result.event === "success") {
        onSuccess(result.info.secure_url);
      }
    }
  );

  widget.open();
}
