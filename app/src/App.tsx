import Map from "react-map-gl/mapbox";
import "./index.css";

export function App() {
  return (
    <div className="app">
      <Map
        mapboxAccessToken={process.env.BUN_PUBLIC_MAPBOX_TOKEN}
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
