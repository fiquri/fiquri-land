import { getPayload } from 'payload';
import config from '@payload-config';
import { headers } from 'next/headers'; // Langkah 1: Import headers dari Next.js
import { NextResponse } from 'next/server';


export async function getAuthenticatedUser() {
    const payload = await getPayload({ config });

    // Langkah 2: Ambil headers context dari Next.js
    const headersList = await headers();

    // Langkah 3: Berikan headers tersebut ke payload.auth
    const { user } = await payload.auth({ headers: headersList });

    if (!user) {
        throw new Error('Unauthorized');
    }
    return payload;
}