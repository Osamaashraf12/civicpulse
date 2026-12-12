import { useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";
import MapView, { Circle, Marker } from "react-native-maps";

import { PIN_TIP_RATIO, PinMarker } from "@/components/map/PinMarker";
import { MAP_ZOOM } from "@/config";
import type { GeoPoint } from "@/domain/complaint";

type LocationMapProps = {
  // Where the camera starts.
  initialCenter: GeoPoint;
  pin: GeoPoint | null;
  // Draws the blue accuracy circle around the pin when set.
  accuracyMeters: number | null;
  // Moves the camera here once the map is ready.
  recenterOn: GeoPoint | null;
  onPlacePin: (point: GeoPoint) => void;
  onLoaded: () => void;
};

const PIN_SIZE = 44;
const RECENTER_MS = 400;
// Custom marker views need a short window to draw before tracking stops.
const TRACKING_WINDOW_MS = 600;
const MIN_ACCURACY_RADIUS_M = 15;
const MAX_ACCURACY_RADIUS_M = 150;
const ACCURACY_FILL = "rgba(11, 79, 138, 0.14)";
const ACCURACY_STROKE = "rgba(11, 79, 138, 0.35)";
const ACCURACY_STROKE_WIDTH = 2;

function toPoint(coordinate: {
  latitude: number;
  longitude: number;
}): GeoPoint {
  return {
    latitude: coordinate.latitude,
    longitude: coordinate.longitude,
  };
}

type MapPinProps = {
  coordinate: GeoPoint;
  onMoved: (point: GeoPoint) => void;
};

function MapPin({ coordinate, onMoved }: MapPinProps) {
  const [tracksViewChanges, setTracksViewChanges] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTracksViewChanges(false);
    }, TRACKING_WINDOW_MS);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <Marker
      coordinate={coordinate}
      draggable
      // Android and Google Maps use anchor; Apple Maps uses centerOffset.
      anchor={{ x: 0.5, y: PIN_TIP_RATIO }}
      centerOffset={{
        x: 0,
        y: -PIN_SIZE * (PIN_TIP_RATIO - 0.5),
      }}
      tracksViewChanges={tracksViewChanges}
      onDragEnd={(event) => {
        onMoved(toPoint(event.nativeEvent.coordinate));
      }}
    >
      <PinMarker size={PIN_SIZE} />
    </Marker>
  );
}

export function LocationMap({
  initialCenter,
  pin,
  accuracyMeters,
  recenterOn,
  onPlacePin,
  onLoaded,
}: LocationMapProps) {
  const mapRef = useRef<MapView>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isReady || recenterOn === null) {
      return;
    }

    mapRef.current?.animateToRegion(
      {
        latitude: recenterOn.latitude,
        longitude: recenterOn.longitude,
        latitudeDelta: MAP_ZOOM.latitudeDelta,
        longitudeDelta: MAP_ZOOM.longitudeDelta,
      },
      RECENTER_MS
    );
  }, [isReady, recenterOn]);

  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      initialRegion={{
        latitude: initialCenter.latitude,
        longitude: initialCenter.longitude,
        latitudeDelta: MAP_ZOOM.latitudeDelta,
        longitudeDelta: MAP_ZOOM.longitudeDelta,
      }}
      onMapReady={() => setIsReady(true)}
      onMapLoaded={onLoaded}
      onPress={(event) => {
        onPlacePin(toPoint(event.nativeEvent.coordinate));
      }}
      rotateEnabled={false}
      pitchEnabled={false}
      toolbarEnabled={false}
    >
      {pin !== null && accuracyMeters !== null ? (
        <Circle
          center={pin}
          radius={Math.min(
            Math.max(accuracyMeters, MIN_ACCURACY_RADIUS_M),
            MAX_ACCURACY_RADIUS_M
          )}
          fillColor={ACCURACY_FILL}
          strokeColor={ACCURACY_STROKE}
          strokeWidth={ACCURACY_STROKE_WIDTH}
        />
      ) : null}

      {pin !== null ? (
        <MapPin coordinate={pin} onMoved={onPlacePin} />
      ) : null}
    </MapView>
  );
}