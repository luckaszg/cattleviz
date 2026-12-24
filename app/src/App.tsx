import "./index.css";

import { useRef, useEffect, useState } from "react";
import mapboxgl, { MapMouseEvent } from "mapbox-gl";
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import * as turf from "@turf/turf";

import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";

const INITIAL_CENTER = [-60.12, -22.64];

const INITIAL_ZOOM = 13;

const INITIAL_PITCH = 55;

const usMetricFormatter = Intl.NumberFormat("en-US");

export function App() {
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);

  const [center, setCenter] = useState(INITIAL_CENTER);
  const [zoom, setZoom] = useState(INITIAL_ZOOM);
  const [pitch, setPitch] = useState(INITIAL_PITCH);

  const [roundedArea, setRoundedArea] = useState({});

  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      accessToken: process.env.BUN_PUBLIC_MAPBOX_TOKEN,
      container: mapContainerRef.current,
      center: center,
      zoom: zoom,
      pitch: pitch,
      style: "mapbox://styles/mapbox/standard-satellite",
    });

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true,
      },
      defaultMode: "draw_polygon",
    });

    mapRef.current.addControl(draw);

    // print polygon id when clicked
    mapRef.current?.on("draw.selectionchange", (e: MapMouseEvent) => {
      console.log(e);
      const polygon = e.features[0];
      if (!polygon) return;

      const polygonArea = usMetricFormatter.format(turf.area(polygon));

      const polygonCenter = turf.centroid(polygon).geometry.coordinates;

      new mapboxgl.Popup()
        .setLngLat(polygonCenter)
        .setHTML(`Area: ${polygonArea} m<sup>2</sup>`)
        .addTo(mapRef.current);
    });

    return () => mapRef.current.remove();
  }, []);

  return (
    <>
      <div id="map-container" ref={mapContainerRef} />
    </>
  );
}

export default App;
