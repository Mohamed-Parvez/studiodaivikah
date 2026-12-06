import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { cloudinary } from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Cloudinary credentials are not configured on the server. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
        },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided for upload" },
        { status: 400 }
      );
    }

    // Limit to 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "Resume file size must be less than 10MB" },
        { status: 400 }
      );
    }

    // Validate extension
    const originalName = file.name || "resume.pdf";
    const ext = path.extname(originalName).toLowerCase();
    const allowedExts = [".pdf", ".doc", ".docx"];
    if (!allowedExts.includes(ext)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid file format. Please upload a PDF or Word document (.pdf, .doc, .docx)",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const cleanBaseName = path
      .basename(originalName, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 40);
    const uniqueFileName = `resume_${Date.now()}_${cleanBaseName}${ext}`;

    const uploadResult: { secure_url?: string } = await new Promise(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "resumes",
              resource_type: "raw",
              public_id: uniqueFileName,
            },
            (err, result) => {
              if (err || !result) {
                reject(err || new Error("Empty response from Cloudinary"));
              } else {
                resolve(result);
              }
            }
          )
          .end(buffer);
      }
    );

    if (!uploadResult?.secure_url) {
      throw new Error("Cloudinary did not return a secure file URL");
    }

    return NextResponse.json(
      {
        success: true,
        url: uploadResult.secure_url,
        fileName: originalName,
        size: file.size,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Cloudinary resume upload failed:", error);
    const message =
      error instanceof Error ? error.message : "Failed to upload resume to Cloudinary";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
