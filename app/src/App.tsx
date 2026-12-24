import "./index.css";

import { useRef, useEffect, useState, type Ref } from "react";
import mapboxgl from "mapbox-gl";

import "mapbox-gl/dist/mapbox-gl.css";

const INITIAL_CENTER = [-60.12, -22.64];

const INITIAL_ZOOM = 13;

export function App() {
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);

  const [center, setCenter] = useState(INITIAL_CENTER);
  const [zoom, setZoom] = useState(INITIAL_ZOOM);

  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      accessToken: process.env.BUN_PUBLIC_MAPBOX_TOKEN,
      container: mapContainerRef.current,
      center: center,
      zoom: zoom,
      pitch: 55,
      style: "mapbox://styles/mapbox/standard-satellite",
    });

    return () => {
      mapRef.current.remove();
    };
  }, []);

  return (
    <>
      <div id="map-container" ref={mapContainerRef} />
    </>
  );
}

export default App;
