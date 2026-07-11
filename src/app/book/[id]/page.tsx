import { Suspense } from 'react';
import BookClient from './BookClient';
import { LoadingBlock } from '@/components/States';

export default function Page() {
  return (
    <Suspense fallback={<LoadingBlock label="Loading booking form" />}>
      <BookClient />
    </Suspense>
  );
}
