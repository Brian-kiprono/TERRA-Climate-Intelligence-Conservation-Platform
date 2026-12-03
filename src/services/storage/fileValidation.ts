import { getFirebaseClient } from '@/src/services/firebase/client';

export const ALLOWED_MEDIA_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'application/pdf',
] as const;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_DOCUMENT_BYTES = 15 * 1024 * 1024; // 15 MB

export interface FileValidationResult {
  valid: boolean;
  sanitizedName: string;
  error?: string;
}

export function sanitizeFilename(rawName: string): string {
  const base = rawName.split(/[/\\]/).pop() ?? 'asset';
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^\.+/, '');
  return cleaned || `upload-${Date.now()}`;
}

export function validateUploadFile(file: {
  name: string;
  type: string;
  size: number;
}): FileValidationResult {
  const sanitizedName = sanitizeFilename(file.name);

  if (!ALLOWED_MEDIA_MIME_TYPES.includes(file.type as (typeof ALLOWED_MEDIA_MIME_TYPES)[number])) {
    return {
      valid: false,
      sanitizedName,
      error: `Unsupported file type "${file.type || 'unknown'}". Allowed formats: JPEG, PNG, WebP, AVIF, and PDF.`,
    };
  }

  const maxLimit = file.type === 'application/pdf' ? MAX_DOCUMENT_BYTES : MAX_IMAGE_BYTES;
  if (file.size <= 0 || file.size > maxLimit) {
    const limitMb = Math.round(maxLimit / (1024 * 1024));
    return {
      valid: false,
      sanitizedName,
      error: `File size exceeds the ${limitMb} MB security limit for ${file.type}.`,
    };
  }

  return { valid: true, sanitizedName };
}

export async function uploadTerraAsset(
  file: File,
  folder: 'initiatives' | 'projects' | 'articles' | 'reports'
): Promise<{ mode: 'firebase' | 'local-preview'; url: string; sanitizedName: string }> {
  const validation = validateUploadFile(file);
  if (!validation.valid) {
    throw new Error(validation.error ?? 'Invalid upload file.');
  }

  const fb = await getFirebaseClient();
  if (!fb) {
    return {
      mode: 'local-preview',
      url: URL.createObjectURL(file),
      sanitizedName: validation.sanitizedName,
    };
  }

  const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
  const storagePath = `terra-media/${folder}/${Date.now()}-${validation.sanitizedName}`;
  const fileRef = ref(fb.storage, storagePath);
  await uploadBytes(fileRef, file, {
    contentType: file.type,
    customMetadata: {
      originalName: validation.sanitizedName,
    },
  });
  const url = await getDownloadURL(fileRef);
  return {
    mode: 'firebase',
    url,
    sanitizedName: validation.sanitizedName,
  };
}
