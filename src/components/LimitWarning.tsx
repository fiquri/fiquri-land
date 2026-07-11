import { getPayload } from 'payload';
import config from '@payload-config';
import { getCollectionLimit } from '@/lib/rule/limitUtils';

type Props = {
  collection: string;
  field: string;
};

export default async function LimitWarning({ collection, field }: Props) {
  const payload = await getPayload({ config });
  const { limit, total } = await getCollectionLimit(payload, collection, field);

  return (
    <div style={{ padding: '10px',  border: '1px solid #dee2e6', marginBottom: '10px' }}>
      <strong>Status:</strong> {total} dari {limit} data yang tersedia.
    </div>
  );
}