import { Suspense } from 'react';
import HomeClient from './HomeClient';
import { LoadingBlock } from '@/components/States';

export default function Home() {
  return (
    <Suspense fallback={<LoadingBlock label="Loading board" />}>
      <HomeClient />
    </Suspense>
  );
}
