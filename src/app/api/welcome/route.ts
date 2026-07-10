import { getAuthenticatedUser } from '@/lib/auth/auth'; // Import utility tadiimport { headers } from 'next/headers'; // Langkah 1: Import headers dari Next.js
import { NextRequest, NextResponse } from 'next/server';

async function checkUserAccess(searchParams : any) {
  const authPayload =  await getAuthenticatedUser();

    const value = searchParams.get('value');

   // 2. Logika: /welcome?value=true
  if (value === 'true') {
    const settignsData = await authPayload.findGlobal({ slug: 'settings' });
    return NextResponse.json({ settings: settignsData.author });
  }
  return false;
}


export async function GET(req: NextRequest) {
  

  // Ambil query parameters
  const { searchParams } = new URL(req.url);
  const aboutId = searchParams.get('about');

  const check = await checkUserAccess(searchParams);
  if(check){
    return check;
  }
// // ---------------

//     const authPayload =  await getAuthenticatedUser();
//     console.log(aboutId);

//   // 3. Logika: /welcome?post=alien
//   if (aboutId) {
//     const aboutResult = await authPayload.find({
//       collection: 'about', // Pastikan slug koleksi Anda benar
//       where: {
//         title: {
//           equals: aboutId,
//         },
//       },
//     });

//     if (aboutResult.docs.length > 0) {
//       return NextResponse.json(aboutResult.docs[0]);
//     } else {
//       return NextResponse.json({ error: 'Post not found' }, { status: 404 });
//     }
//   }

//   // Default: Return empty jika tidak memenuhi kondisi di atas
//   return NextResponse.json({});
}