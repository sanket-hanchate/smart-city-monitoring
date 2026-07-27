import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import { Navigation, MapPin, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const pickerIcon = L.divIcon({
  className: 'picker-marker',
  html: `
    <div style="
      background: #ef4444;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 0 16px rgba(239, 68, 68, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
    "></div>
  `,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Click listener inside map component
const MapClickHandler = ({ onLocationSelect }) => {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const LocationPickerMap = ({ onLocationPicked, defaultLat = 19.076, defaultLng = 72.8777 }) => {
  const [position, setPosition] = useState({ lat: defaultLat, lng: defaultLng });
  const [loading, setLoading] = useState(false);
  const [addressInfo, setAddressInfo] = useState({
    address: 'Click on map or use GPS button to detect location',
    city: 'Smart City Metro',
    state: 'State Hub',
    pinCode: '400001',
  });

  const reverseGeocode = async (lat, lng) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );

      if (res.data && res.data.address) {
        const addr = res.data.address;
        const formattedAddress = res.data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        const city = addr.city || addr.town || addr.village || addr.suburb || 'Smart City Metro';
        const state = addr.state || 'State Hub';
        const pinCode = addr.postcode || '400001';

        const info = {
          latitude: lat,
          longitude: lng,
          address: formattedAddress,
          city,
          state,
          pinCode,
        };

        setAddressInfo(info);
        onLocationPicked(info);
      } else {
        const fallbackInfo = {
          latitude: lat,
          longitude: lng,
          address: `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
          city: 'Smart City Metro',
          state: 'State Hub',
          pinCode: '400001',
        };
        setAddressInfo(fallbackInfo);
        onLocationPicked(fallbackInfo);
      }
    } catch (error) {
      console.error('Reverse geocode error:', error);
      const fallbackInfo = {
        latitude: lat,
        longitude: lng,
        address: `Selected Pin (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        city: 'Smart City Metro',
        state: 'State Hub',
        pinCode: '400001',
      };
      setAddressInfo(fallbackInfo);
      onLocationPicked(fallbackInfo);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (lat, lng) => {
    setPosition({ lat, lng });
    reverseGeocode(lat, lng);
  };

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setPosition({ lat, lng });
        reverseGeocode(lat, lng);
        toast.success('GPS coordinates acquired!');
      },
      (err) => {
        setLoading(false);
        toast.error('Could not get GPS location. Click on the map manually.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    reverseGeocode(defaultLat, defaultLng);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-brand-400" />
          <span>Pinpoint Complaint Location on Map</span>
        </label>
        <button
          type="button"
          onClick={handleUseGPS}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600/30 hover:bg-brand-600/50 text-brand-300 text-xs font-semibold border border-brand-500/40 transition-colors"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Navigation className="w-3.5 h-3.5 text-brand-400" />
          )}
          <span>{loading ? 'Detecting GPS...' : 'Use My GPS Location'}</span>
        </button>
      </div>

      {/* Leaflet Map Picker */}
      <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-inner relative">
        <MapContainer
          center={[position.lat, position.lng]}
          zoom={14}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[position.lat, position.lng]} icon={pickerIcon} />
          <MapClickHandler onLocationSelect={handleSelect} />
        </MapContainer>
      </div>

      {/* Selected Location Information Bar */}
      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-brand-500/20 text-brand-400">
          <MapPin className="w-5 h-5" />
        </div>
        <div className="flex-1 text-xs">
          <p className="font-semibold text-slate-200 line-clamp-1">{addressInfo.address}</p>
          <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
            <span>City: <strong className="text-slate-300">{addressInfo.city}</strong></span>
            <span>PIN Code: <strong className="text-brand-400">{addressInfo.pinCode}</strong></span>
            <span>Lat: <strong>{position.lat.toFixed(4)}</strong></span>
            <span>Lng: <strong>{position.lng.toFixed(4)}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPickerMap;
