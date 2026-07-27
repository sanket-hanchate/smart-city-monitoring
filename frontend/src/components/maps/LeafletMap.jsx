import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Calendar, CheckCircle2, Clock, Wrench } from 'lucide-react';

// Custom Marker Icons for Leaflet
const createCustomMarker = (color) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 0 12px ${color};
        display: flex;
        align-items: center;
        justify-content: center;
      "></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const statusColors = {
  Pending: '#f59e0b', // Amber
  Accepted: '#3b82f6', // Blue
  Working: '#8b5cf6', // Purple
  Resolved: '#10b981', // Emerald
  Closed: '#06b6d4', // Cyan
  Rejected: '#f43f5e', // Rose
};

const LeafletMap = ({ complaints = [], height = '500px', center = [19.076, 72.8777], zoom = 12 }) => {
  return (
    <div style={{ height }} className="w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl relative">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {complaints.map((c) => {
          const lat = c.location?.latitude || 19.076;
          const lng = c.location?.longitude || 72.8777;
          const color = statusColors[c.status] || '#3b82f6';
          const icon = createCustomMarker(color);

          return (
            <Marker key={c._id || c.complaintId} position={[lat, lng]} icon={icon}>
              <Popup>
                <div className="p-1 min-w-[220px]">
                  <div className="flex items-center justify-between gap-2 mb-2 pb-1 border-b border-slate-700">
                    <span className="font-extrabold text-xs text-brand-400">{c.complaintId}</span>
                    <span
                      className="px-2 py-0.5 text-[10px] font-bold rounded-full text-white"
                      style={{ backgroundColor: color }}
                    >
                      {c.status}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-100 mb-1">{c.complaintType}</p>
                  <p className="text-[11px] text-slate-300 line-clamp-2 mb-2">{c.description}</p>

                  <div className="text-[10px] text-slate-400 space-y-1">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="truncate">{c.location?.address || `${lat.toFixed(4)}, ${lng.toFixed(4)}`}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1 font-semibold text-slate-300">
                      <span>Dept: {c.department}</span>
                      <span>• PIN: {c.location?.pinCode}</span>
                    </div>
                  </div>

                  {c.imageUrl && (
                    <img
                      src={c.imageUrl}
                      alt="Complaint"
                      className="mt-2 w-full h-24 object-cover rounded-lg border border-slate-700"
                    />
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default LeafletMap;
