import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || "";

export default function MapboxView({
  center = [77.209, 28.6139],
  zoom = 10,
  markers = [],
}) {
  const mapRef = useRef(null);
  const map = useRef(null);

  const hasToken = Boolean(mapboxgl.accessToken);

  useEffect(() => {
    if (!hasToken) return;
    if (!map.current && mapRef.current) {
      map.current = new mapboxgl.Map({
        container: mapRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center,
        zoom,
      });
    }
    return () => {
      map.current && map.current.remove();
    };
  }, [hasToken]);

  useEffect(() => {
    if (!hasToken || !map.current) return;
    markers.forEach((m) => {
      const el = document.createElement("div");
      el.className =
        "w-3 h-3 bg-red-600 rounded-full border border-white shadow";
      new mapboxgl.Marker(el).setLngLat([m.lng, m.lat]).addTo(map.current);
    });
  }, [markers, hasToken]);

  if (!hasToken) {
    return (
      <div className="w-full h-full rounded-xl overflow-hidden flex items-center justify-center text-sm text-slate-600 bg-slate-100 border border-slate-200">
        Set VITE_MAPBOX_TOKEN in .env to view the map.
      </div>
    );
  }

  return (
    <div ref={mapRef} className="w-full h-full rounded-xl overflow-hidden" />
  );
}
