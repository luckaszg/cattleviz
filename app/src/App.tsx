import Map from "react-map-gl/mapbox";
import "./index.css";

export function App() {
  return (
    <div className="app">
      <Map
        mapboxAccessToken="pk.eyJ1IjoiZGFya3B3aHkiLCJhIjoiY215MDdoMXBhMDFxczJ6bzI1ZXh1Z2R6MSJ9.O2QDIPIiPUoSjFRwHnTyVQ"
        initialViewState={{
          longitude: -122.4,
          latitude: 37.8,
          zoom: 14,
        }}
        style={{ width: 600, height: 400 }}
        mapStyle="mapbox://styles/mapbox/streets-v9"
      />
    </div>
  );
}

export default App;
