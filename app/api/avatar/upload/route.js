// Copied from https://vercel.com/docs/vercel-blob/client-upload (App Router, JavaScript). Filled in where the page says so:
// the signed-in user (cookie app_user), and "db.update", which here is a small file in the same Blob store.
import { handleUpload } from '@vercel/blob/client';
import { put } from '@vercel/blob';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname /*, clientPayload */) => {
        const user = (await cookies()).get('app_user')?.value;
        if (!user) throw new Error('Not authenticated');

        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ userId: user }),
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // Called by Vercel Blob when the client upload completes
        console.log('blob upload completed', blob.pathname, tokenPayload);

        try {
          const { userId } = JSON.parse(tokenPayload);
          await put(`users/${userId}.json`, JSON.stringify({ avatar: blob.url, at: new Date().toISOString() }), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
        } catch (error) {
          throw new Error('Could not update user');
        }
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      // Vercel Blob does not retry the webhook on a 400 response.
      { status: 400 },
    );
  }
}
