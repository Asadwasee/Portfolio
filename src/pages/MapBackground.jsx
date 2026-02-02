import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css"; 

export default function MapBackground() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <MapContainer
        center={[31.5204, 74.3587]} 
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full filter grayscale contrast-125"
        zoomControl={false}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[31.5204, 74.3587]} />
      </MapContainer>
    </div>
  );
}