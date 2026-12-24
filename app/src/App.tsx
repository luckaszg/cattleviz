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
  const drawRef = useRef(null);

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
      defaultMode: "draw_polygon",
    });

    mapRef.current.addControl(draw);
    drawRef.current = draw;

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

  function handleDrawPoint() {
    drawRef.current?.changeMode("draw_point");
  }

  function handleDrawPolygon() {
    drawRef.current?.changeMode("draw_polygon");
  }

  function handleDrawLineString() {
    drawRef.current?.changeMode("draw_line_string");
  }

  function handleDelete() {
    drawRef.current?.trash();
  }

  function handleSave() {
    console.log("saved");
  }

  const mapControls = [
    {
      className: "icon-button mapbox-gl-draw_point",
      title: "Draw a point",
      "aria-label": "Draw a point",
      onClick: () => drawRef.current?.changeMode("draw_point"),
    },
    {
      className: "icon-button mapbox-gl-draw_polygon",
      title: "Draw a polygon",
      "aria-label": "Draw a polygon",
      onClick: () => drawRef.current?.changeMode("draw_polygon"),
    },
    {
      className: "icon-button mapbox-gl-draw_line",
      title: "Draw a Line String",
      "aria-label": "Draw a Line String",
      onClick: () => drawRef.current?.changeMode("draw_line_string"),
    },

    {
      className: "icon-button mapbox-gl-draw_trash",
      title: "Delete selected item",
      "aria-label": "Delete selected item",
      onClick: () => drawRef.current?.trash(),
    },
    {
      className: "save-button",
      title: "Save",
      onClick: () => console.log("saved"),
    },
  ];

  return (
    <>
      <div id="map-container" ref={mapContainerRef} />
      <div className="bottom-panel">
        {mapControls.map((mapControl) => (
          <button
            type="button"
            className={
              mapControl.title == "Save"
                ? `${mapControl.className}`
                : `icon-button ${mapControl.className}`
            }
            title={mapControl.title}
            onClick={mapControl.onClick}
          >
            {mapControl.title == "Save" && mapControl.title}
          </button>
        ))}
      </div>
    </>
  );
}

export default App;
