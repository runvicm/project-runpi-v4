import { lazy, Suspense, useEffect, useState } from 'react';
import type { MapProps } from './Map';

const Map = lazy(() => import('./Map'));

export default function ClientMap({ position, venueName }: MapProps) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  if (!isClient) return <p>Loading map...</p>;

  return (
    <Suspense fallback={<p>Loading map...</p>}>
      <Map position={position} venueName={venueName} />
    </Suspense>
  );
}
