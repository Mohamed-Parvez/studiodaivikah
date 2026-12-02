/** External Cloudinary Upload Widget v2 script URL. */
export const CLOUDINARY_WIDGET_SCRIPT_URL =
  "https://widget.cloudinary.com/v2.0/global/all.js";

/** Default Cloudinary upload configurations shared across admin managers. */
export const CLOUDINARY_PRESETS = {
  portfolio: {
    cloudName: "dbe4dwnzf",
    uploadPreset: "mpd_portfolio",
    sources: ["local", "url", "camera"],
  },
  blog: {
    cloudName: "dlwlrv6c4",
    uploadPreset: "mpd_db",
    sources: ["local", "url", "camera"],
  },
} as const;
