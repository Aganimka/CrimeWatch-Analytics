
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { ICrime } from '../models/Crime';

// Fix for default marker icons in React Leaflet
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface CrimeMapProps {
  crimes: ICrime[];
}

/**
 * SOLID: Single Responsibility Principle
 * This component is only responsible for rendering the map and its markers.
 */
const CrimeMap: React.FC<CrimeMapProps> = ({ crimes }) => {
  const center: [number, number] = [55.7558, 37.6173]; // Moscow center

  return (
    <div className="map-container">
      <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {crimes.map((crime) => (
          <Marker key={crime.id} position={[crime.location.lat, crime.location.lng]}>
            <Popup>
              <div className="crime-popup">
                <div className="crime-popup__type">{crime.type}</div>
                <div className={`crime-popup__severity crime-popup__severity--${crime.severity}`}>
                  {crime.severity}
                </div>
                <p className="crime-popup__description">{crime.description}</p>
                <div className="crime-popup__meta">
                  <span>{crime.date}</span> | <span>{crime.location.address}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default CrimeMap;
