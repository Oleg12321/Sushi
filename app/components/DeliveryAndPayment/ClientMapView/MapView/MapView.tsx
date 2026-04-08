import { useEffect, useState, type ComponentType } from "react";
import type {
  LatLngTuple,
  LeafletModules,
  MapViewContentProps,
  MapViewProps,
} from "../MapView.types";

import { defaultCenter, greenZone, yellowZone } from "../../data";
import {
  GREEN_ZONE_STYLE,
  MAP_STYLE,
  MARKER_ICON_OPTIONS,
  YELLOW_ZONE_STYLE,
} from "../MapView.constants";
import type { MapContainerProps } from "react-leaflet";
import { MapPlaceholder } from "../../MapView.placeholder/MapView.placeholder";
import { useLeaflet } from "~/hooks/useLeaflet";

function MapViewContent({
  selectedStreet,
  TileLayer,
  Polygon,
  Marker,
  Popup,
  useMap,
}: MapViewContentProps) {
  const map = useMap?.();

  useEffect(() => {
    if (!map) return;
    if (!selectedStreet) {
      map.flyTo(defaultCenter, 12, { animate: true, duration: 0.5 });
      return;
    }

    if (
      typeof selectedStreet.lat !== "number" ||
      typeof selectedStreet.lng !== "number"
    )
      return;

    const center: LatLngTuple = [selectedStreet.lat, selectedStreet.lng];
    map.flyTo(center, 14, { animate: true, duration: 0.5 });
  }, [selectedStreet, map]);

  return (
    <>
      {TileLayer && (
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      )}

      <Polygon positions={greenZone} pathOptions={GREEN_ZONE_STYLE} />

      <Polygon positions={yellowZone} pathOptions={YELLOW_ZONE_STYLE} />

      {Marker && Popup && selectedStreet && (
        <Marker
          key={`${selectedStreet.lat}-${selectedStreet.lng}`}
          position={[selectedStreet.lat, selectedStreet.lng]}
        >
          <Popup>
            <div className="map-popup">
              <h4>{selectedStreet.name}</h4>
              <p
                style={{
                  color:
                    selectedStreet.zone === "Зелена зона"
                      ? "#11a844"
                      : "#d4a017",
                  fontWeight: 600,
                }}
              >
                ● {selectedStreet.zone}
              </p>
            </div>
          </Popup>
        </Marker>
      )}
    </>
  );
}

export default function MapView({ selectedStreet }: MapViewProps) {
  const { mods, MapContainerComp } = useLeaflet();

  if (!mods || !MapContainerComp) return <MapPlaceholder />;

  const { TileLayer, Polygon, Marker, Popup, useMap } = mods;
  return (
    <div className="delivery-map__container">
      <MapContainerComp
        center={defaultCenter}
        zoom={12}
        zoomControl={true}
        scrollWheelZoom={true}
        dragging={true}
        doubleClickZoom={true}
        style={MAP_STYLE}
      >
        <MapViewContent
          selectedStreet={selectedStreet}
          TileLayer={TileLayer}
          Polygon={Polygon}
          Marker={Marker}
          Popup={Popup}
          useMap={useMap}
        />
      </MapContainerComp>
    </div>
  );
}
