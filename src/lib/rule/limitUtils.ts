// lib/limitUtils.ts
import { cache } from 'react';
import { Payload } from 'payload';

// Fungsi generic untuk menghitung total dan mengambil limit
export const getCollectionLimit = cache(
  async (payload: Payload, collectionSlug: any, fieldName: string) => {
    // 1. Ambil limit dari collection
    const settings = await payload.find({
      collection: 'site',
      limit : 1,
      where: {
        parameter_id: { equals: fieldName }
      }
    });

    // 2. Ambil total dari Collection
    const { totalDocs } = await payload.count({ collection: collectionSlug as any });

    return { 
      limit: settings.docs[0] ? Number(settings.docs[0].value) : 1, 
      total: totalDocs 
    };
  }
);