/**
 * Firebase Storage integration.
 * Here we only generate signed upload URLs from the server side if needed later.
 * For MVP, client can upload directly via Firebase Web SDK using security rules.
 *
 * Left as a placeholder for future server-generated signed URLs.
 */

export async function createSignedUploadUrl(_args: {
  path: string;          // e.g. "notes/{uid}/{uuid}.pdf"
  contentType: string;   // "application/pdf", "image/png", ...
}) {
  // Implement using @google-cloud/storage or Firebase Admin when required.
  // Returning a stub so API compiles; the web will use client-side SDK for uploads.
  return { url: "", expiresAt: 0 };
}
