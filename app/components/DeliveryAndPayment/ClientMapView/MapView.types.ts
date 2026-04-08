import type { MapContainerProps } from "react-leaflet";
import type { Street } from "../DeliveryAndPayment.types";
import type { ComponentType } from "react";

export interface MapViewProps {
  selectedStreet: Street | null;
}
export type LatLngTuple = [number, number];

export interface LeafletModules {
  TileLayer: any;
  Polygon: any;
  Marker?: any;
  Popup?: any;
  useMap?: () => any;
}
export interface LeafletState {
  mods: LeafletModules | null;
  MapContainerComp: ComponentType<MapContainerProps> | null;
}
export interface MapViewContentProps extends MapViewProps, LeafletModules {}
