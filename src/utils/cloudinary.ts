
import manifest from "../data/cloudinary-manifest.json";

type CloudinaryAsset = {
  public_id: string;
  secure_url: string;
  resource_type: "image" | "video";
  asset_folder: string;
};

const cloudinaryAssets = manifest as Record<string, CloudinaryAsset>;

/**
 * Converts an existing local image/video path into its Cloudinary URL.
 *
 * Example:
 * /images/portfolio/Wedding/photo.jpg
 * becomes the matching Cloudinary secure_url.
 */
export function getCloudinaryUrl(
  localPath: string | undefined | null,
  expectedType?: "image" | "video"
): string {
  if (!localPath) return "";

  // Leave external URLs and data URLs unchanged.
  if (
    localPath.startsWith("http://") ||
    localPath.startsWith("https://") ||
    localPath.startsWith("data:")
  ) {
    return localPath;
  }

  // Normalize the path to match the manifest keys.
  let manifestPath = localPath
    .trim()
    .replace(/\\/g, "/")
    .split(/[?#]/)[0]
    .replace(/^\/+/, "");

  // Remove the public images directory prefix.
  manifestPath = manifestPath.replace(/^images\//i, "");

  const asset = cloudinaryAssets[manifestPath];

  // Keep the original local path if no Cloudinary match exists.
  if (!asset || !asset.secure_url) {
    console.warn("[Cloudinary] Asset not found:", manifestPath);
    return localPath;
  }

  // Avoid accidentally using a video URL for an image or vice versa.
  if (expectedType && asset.resource_type !== expectedType) {
    console.warn("[Cloudinary] Resource type mismatch:", manifestPath);
    return localPath;
  }

  return asset.secure_url;
}

export function getCloudinaryImageUrl(
  localPath: string | undefined | null
): string {
  return getCloudinaryUrl(localPath, "image");
}

export function getCloudinaryVideoUrl(
  localPath: string | undefined | null
): string {
  return getCloudinaryUrl(localPath, "video");
}
console.log(
  "[Cloudinary test] Image:",
  getCloudinaryImageUrl("/images/portfolio/img.jpg")
);

console.log(
  "[Cloudinary test] Video:",
  getCloudinaryVideoUrl(
    "/images/portfolio/Pre-wedd/couple2/SaveInta.com_AQMKu7FK87z4yXFU5s7fIaeG5lrHca08OPSNKoF35njEjFQAvsMQFv5b7B11MMPlbiPaZu-V6mtp2TXgOg1OQPH2Ly0pSSSlVw8hGsg.mp4"
  )
);