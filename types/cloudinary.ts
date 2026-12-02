/** Result payload returned by the Cloudinary Upload Widget callback. */
export interface CloudinaryUploadResult {
  event: string;
  info: {
    secure_url: string;
    public_id?: string;
    original_filename?: string;
  };
}

/** Minimal browser global type definition for Cloudinary Upload Widget. */
export interface CloudinaryGlobal {
  createUploadWidget: (
    options: Record<string, unknown>,
    callback: (error: unknown, result: CloudinaryUploadResult) => void
  ) => { open: () => void };
}

/** Standard state shape for admin image cropping dialogs. */
export interface CropperModalState<TTarget = unknown> {
  isOpen: boolean;
  imageUrl: string;
  targetItem?: TTarget | null;
}
