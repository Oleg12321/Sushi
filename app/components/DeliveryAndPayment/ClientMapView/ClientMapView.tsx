import React, { Suspense, useEffect, useState } from "react";
import "./MapView.css";
import type { MapViewProps } from "./MapView.types";
import { MapPlaceholder } from "../MapView.placeholder/MapView.placeholder";

export default function ClientMapView({ selectedStreet }: MapViewProps) {
  const [isClient, setIsClient] = useState(false);
  const [MapComponent, setMapComponent] = useState<React.LazyExoticComponent<
    React.ComponentType<any>
  > | null>(null);

  useEffect(() => {
    setIsClient(true);
    setMapComponent(React.lazy(() => import("./MapView/MapView")));
  }, []);

  if (!isClient) return null;
  if (!MapComponent) return <MapPlaceholder />;

  return (
    <Suspense fallback={<MapPlaceholder />}>
      <MapComponent selectedStreet={selectedStreet} />
    </Suspense>
  );
}
