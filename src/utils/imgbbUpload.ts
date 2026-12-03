import { compressImageFile } from './imageCompress';

export interface UploadedImageResult {
  url: string;
  provider: 'imgbb' | 'inline';
}

export async function uploadImageAsset(
  file: File,
  options?: { maxWidth?: number; quality?: number; imgbbApiKey?: string }
): Promise<UploadedImageResult> {
  const maxWidth = options?.maxWidth ?? 1200;
  const quality = options?.quality ?? 0.84;
  const compressedDataUrl = await compressImageFile(file, maxWidth, quality);
  const base64Payload = compressedDataUrl.replace(/^data:image\/\w+;base64,/, '');

  // 1. Prefer server-side proxy (/api/upload-image) when Node backend is running
  try {
    const proxyRes = await fetch('/api/upload-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imageBase64: base64Payload,
        name: file.name.replace(/\.[^.]+$/, ''),
      }),
    });
    const contentType = proxyRes.headers.get('content-type') || '';
    if (proxyRes.ok && contentType.includes('application/json')) {
      const json = (await proxyRes.json()) as { url?: string };
      if (json.url) {
        return { url: json.url, provider: 'imgbb' };
      }
    }
  } catch {
    // Ignore and fall back to client ImgBB key or compressed data URL
  }

  // 2. Direct ImgBB upload when configured via Admin Site Settings or build env (for static Hostinger)
  const clientKey =
    options?.imgbbApiKey?.trim() ||
    (import.meta.env.VITE_IMGBB_API_KEY as string | undefined)?.trim();

  if (clientKey) {
    try {
      const formData = new FormData();
      formData.append('image', base64Payload);
      formData.append('name', file.name.replace(/\.[^.]+$/, ''));

      const imgbbRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${encodeURIComponent(clientKey)}`,
        {
          method: 'POST',
          body: formData,
        }
      );
      if (imgbbRes.ok) {
        const result = (await imgbbRes.json()) as {
          success?: boolean;
          data?: { display_url?: string; url?: string };
        };
        const hostedUrl = result?.data?.display_url || result?.data?.url;
        if (result?.success && hostedUrl) {
          return { url: hostedUrl, provider: 'imgbb' };
        }
      }
    } catch {
      // Fall back gracefully to compressed inline image
    }
  }

  return { url: compressedDataUrl, provider: 'inline' };
}
