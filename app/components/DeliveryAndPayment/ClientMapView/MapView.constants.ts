import type { PointTuple } from "leaflet";

export const PLACEHOLDER_STYLE = { height: "400px", width: "100%" } as const;
export const MAP_STYLE = { height: "298px", width: "100%" } as const;

export const GREEN_ZONE_STYLE = {
  color: "#0b8f37",
  fillColor: "#0b8f37",
  fillOpacity: 0.45,
  weight: 1,
} as const;

export const YELLOW_ZONE_STYLE = {
  color: "#f4c430",
  fillColor: "#f4c430",
  fillOpacity: 0.45,
  weight: 2,
} as const;

export const MARKER_ICON_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png";

export const MARKER_SHADOW_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png";

export const MARKER_ICON_OPTIONS = {
  iconUrl: MARKER_ICON_URL,
  shadowUrl: MARKER_SHADOW_URL,
  iconSize: [25, 41] as PointTuple,
  iconAnchor: [12, 41] as PointTuple,
  popupAnchor: [1, -34] as PointTuple,
  shadowSize: [41, 41] as PointTuple,
};
