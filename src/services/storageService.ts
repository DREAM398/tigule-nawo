import { supabase } from "../lib/supabase";

async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);

    const maxSize = 1600;
    const scale = Math.min(
      1,
      maxSize / Math.max(bitmap.width, bitmap.height)
    );

    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.8)
    );

    if (!blob || blob.size >= file.size) return file;

    const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";

    return new File([blob], newName, { type: "image/jpeg" });
  } catch (error) {
    console.error("Image compression failed, using original:", error);
    return file;
  }
}

async function uploadOne(file: File, index: number) {
  const prepared = await compressImage(file);

  const safeName = prepared.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const random = Math.random().toString(36).slice(2, 8);
  const fileName = `${Date.now()}-${index}-${random}-${safeName}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(fileName, prepared);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

export async function uploadProductImage(file: File) {
  return uploadOne(file, 0);
}

export async function uploadProductImages(files: File[]) {
  return Promise.all(
    files.map((file, index) => uploadOne(file, index))
  );
}
