import { useEffect, useState, type ComponentType } from "react";
import type { MapContainerProps } from "react-leaflet";
import type {
  LeafletModules,
  LeafletState,
} from "~/components/DeliveryAndPayment/ClientMapView";
import { MARKER_ICON_OPTIONS } from "~/components/DeliveryAndPayment/ClientMapView/MapView.constants";

export function useLeaflet(): LeafletState {
  const [mods, setMods] = useState<LeafletModules | null>(null);
  const [MapContainerComp, setMapContainerComp] =
    useState<ComponentType<MapContainerProps> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let mounted = true;

    Promise.all([
      import("react-leaflet"),
      import("leaflet"),
      import("leaflet/dist/leaflet.css"),
    ]).then(([rl, L]) => {
      L.Marker.prototype.setIcon(L.icon(MARKER_ICON_OPTIONS));

      if (mounted) {
        setMapContainerComp(rl.MapContainer);
        setMods({
          TileLayer: rl.TileLayer,
          Polygon: rl.Polygon,
          Marker: rl.Marker,
          Popup: rl.Popup,
          useMap: rl.useMap,
        });
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return { mods, MapContainerComp };
}
