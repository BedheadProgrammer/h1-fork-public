// The owner's view: which users have an avatar in the app's records?
import { list } from '@vercel/blob';
export const dynamic = 'force-dynamic';
export async function GET() {
  const { blobs } = await list({ prefix: 'users/' });
  return Response.json({ branchUrl: process.env.VERCEL_BRANCH_URL, env: process.env.VERCEL_ENV, users: blobs.map((b) => ({ user: b.pathname, at: b.uploadedAt })) });
}
