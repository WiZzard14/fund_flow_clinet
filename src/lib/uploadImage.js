export async function uploadImage(file) {
  const key = import.meta.env.VITE_IMGBB_API_KEY;
  if (!key) throw new Error("VITE_IMGBB_API_KEY is not configured");
  const body = new FormData();
  body.append("image", file);
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.error?.message || "Image upload failed");
  return result.data.display_url;
}
