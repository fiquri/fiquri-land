// components/LimitWrapper.tsx
import LimitWarning from "../LimitWarning";

// Ini adalah generator yang menerima string dan mengembalikan komponen
export const createLimitWrapper = (collection: any, field: string) => {
  return function LimitWrapper() {
    return <LimitWarning collection={collection} field={field} />;
  };
};