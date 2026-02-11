// app/location/page.tsx - UPDATED WITH PROPER PATHS
'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';

import { MapPin, Navigation, Phone, Mail, Clock, Car, Train, Bus } from 'lucide-react';

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), {
  ssr: false,
  loading: () => <div className="h-[500px] bg-gray-200 animate-pulse rounded-lg"></div>
});
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false });

// Import leaflet CSS
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Next.js
let L: any;

const officeLocations = [
  {
    id: 1,
    name: 'Headquarters',
    address: '123 Real Estate Avenue, San Francisco, CA 94107',
    phone: '(555) 123-4567',
    email: 'hq@estatepro.com',
    position: [37.7749, -122.4194] as [number, number],
    hours: 'Mon-Fri: 9am-6pm, Sat: 10am-4pm',
    image: '/images/locations/headquarters.jpg'
  },
  {
    id: 2,
    name: 'Los Angeles Office',
    address: '456 Sunset Boulevard, Los Angeles, CA 90028',
    phone: '(555) 234-5678',
    email: 'la@estatepro.com',
    position: [34.0522, -118.2437] as [number, number],
    hours: 'Mon-Fri: 8am-7pm, Sat-Sun: 10am-5pm',
    image: '/images/locations/los-angeles.jpg'
  },
  {
    id: 3,
    name: 'New York Office',
    address: '789 Broadway Avenue, New York, NY 10003',
    phone: '(555) 345-6789',
    email: 'ny@estatepro.com',
    position: [40.7128, -74.0060] as [number, number],
    hours: 'Mon-Fri: 8am-8pm, Sat: 9am-5pm',
    image: '/images/locations/new-york.jpg'
  },
  {
    id: 4,
    name: 'Miami Office',
    address: '101 Ocean Drive, Miami, FL 33139',
    phone: '(555) 456-7890',
    email: 'miami@estatepro.com',
    position: [25.7617, -80.1918] as [number, number],
    hours: 'Mon-Fri: 9am-6pm, Sat-Sun: 10am-4pm',
    image: '/images/locations/miami.jpg'
  },
];

const transportOptions = [
  { icon: <Car className="w-5 h-5" />, name: 'Parking', details: 'Free parking available' },
  { icon: <Train className="w-5 h-5" />, name: 'Subway', details: '2 blocks from station' },
  { icon: <Bus className="w-5 h-5" />, name: 'Bus', details: 'Multiple bus lines nearby' },
];

// Helper function to download and save Leaflet marker images
export const setupLeafletIcons = () => {
  if (typeof window !== 'undefined') {
    import('leaflet').then((leaflet) => {
      L = leaflet.default;
      
      // Fix for default marker icons in Next.js
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: '/images/leaflet/marker-icon-2x.png',
        iconUrl: '/images/leaflet/marker-icon.png',
        shadowUrl: '/images/leaflet/marker-shadow.png',
      });
    });
  }
};

export default function LocationPage() {
  const [selectedLocation, setSelectedLocation] = useState(officeLocations[0]);
  const [mapCenter, setMapCenter] = useState<[number, number]>(officeLocations[0].position);
  const [isClient, setIsClient] = useState(false);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Dynamically import Leaflet only on client side
    if (typeof window !== 'undefined') {
      import('leaflet').then((leaflet) => {
        L = leaflet.default;
        setLeafletLoaded(true);
        
        // Fix for default marker icons in Next.js
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: '/images/leaflet/marker-icon-2x.png',
          iconUrl: '/images/leaflet/marker-icon.png',
          shadowUrl: '/images/leaflet/marker-shadow.png',
        });
      });
    }
  }, []);

  const handleLocationSelect = (location: typeof officeLocations[0]) => {
    setSelectedLocation(location);
    setMapCenter(location.position);
  };

  // Memoize the custom icons to prevent unnecessary recreations
  const customIcon = useMemo(() => {
    if (typeof window === 'undefined' || !L || !leafletLoaded) return null;
    
    return L.divIcon({
      html: `
        <div style="
          width: 32px;
          height: 32px;
          background: #2563eb;
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: 12px;
            height: 12px;
            background: white;
            border-radius: 50%;
          "></div>
        </div>
      `,
      className: '',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });
  }, [leafletLoaded]);

  const defaultIcon = useMemo(() => {
    if (typeof window === 'undefined' || !L || !leafletLoaded) return null;
    
    return L.icon({
      iconUrl: '/images/leaflet/marker-icon.png',
      iconRetinaUrl: '/images/leaflet/marker-icon-2x.png',
      shadowUrl: '/images/leaflet/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
  }, [leafletLoaded]);

  return (
    <main className="min-h-screen bg-white">
    
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Locations</h1>
          <p className="text-xl text-blue-100">
            Visit our offices across the United States
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Location List */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Offices</h2>
              <div className="space-y-4">
                {officeLocations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleLocationSelect(location)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                      selectedLocation.id === location.id
                        ? 'bg-blue-50 border-2 border-blue-500 shadow-md'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        selectedLocation.id === location.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-600'
                      }`}>
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-bold ${
                          selectedLocation.id === location.id ? 'text-blue-700' : 'text-gray-900'
                        }`}>
                          {location.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{location.address}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Transportation Options */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Getting Here</h3>
              <div className="space-y-3">
                {transportOptions.map((transport, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {transport.icon}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transport.name}</p>
                      <p className="text-sm text-gray-600">{transport.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Map & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Interactive Map */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">{selectedLocation.name}</h2>
                <p className="text-gray-600">{selectedLocation.address}</p>
              </div>
              
              <div className="h-[500px] relative">
                {isClient && leafletLoaded ? (
                  <MapContainer
                    center={mapCenter}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                    className="z-0"
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {officeLocations.map((location) => {
                      const icon = location.id === selectedLocation.id 
                        ? defaultIcon 
                        : customIcon;
                      
                      return (
                        <Marker
                          key={location.id}
                          position={location.position}
                          icon={icon || undefined}
                          eventHandlers={{
                            click: () => handleLocationSelect(location),
                          }}
                        >
                          <Popup>
                            <div className="p-2">
                              <h3 className="font-bold">{location.name}</h3>
                              <p className="text-sm">{location.address}</p>
                              <p className="text-sm text-gray-600">{location.phone}</p>
                            </div>
                          </Popup>
                        </Marker>
                      );
                    })}
                  </MapContainer>
                ) : (
                  <div className="h-full bg-gray-200 animate-pulse flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-500">Loading map...</div>
                    </div>
                  </div>
                )}
                
                {/* Map Controls Overlay */}
                {isClient && (
                  <div className="absolute top-4 right-4 flex flex-col space-y-2 z-[1000]">
                    <button
                      onClick={() => {
                        if (navigator.geolocation) {
                          navigator.geolocation.getCurrentPosition((position) => {
                            setMapCenter([position.coords.latitude, position.coords.longitude]);
                          });
                        }
                      }}
                      className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                      title="Find My Location"
                    >
                      <Navigation className="w-5 h-5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => window.open(`https://maps.google.com/?q=${selectedLocation.address}`, '_blank')}
                      className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                      title="Open in Google Maps"
                    >
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Location Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">{selectedLocation.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium text-gray-900">{selectedLocation.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Business Hours</p>
                      <p className="font-medium text-gray-900">{selectedLocation.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Directions Panel */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Get Directions</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Starting Point
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.address}`, '_blank')}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Get Directions
                  </button>
                </form>
              </div>
            </div>

            {/* Nearby Attractions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Nearby Attractions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'Shopping Mall', distance: '0.5 miles' },
                  { name: 'Restaurant District', distance: '0.3 miles' },
                  { name: 'City Park', distance: '0.8 miles' },
                ].map((attraction, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium text-gray-900">{attraction.name}</p>
                    <p className="text-sm text-gray-600">{attraction.distance} away</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Coverage Section */}
      <div className="bg-gradient-to-r from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nationwide Coverage</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              With offices in major cities across the country, we're always nearby to serve you
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { city: 'San Francisco', properties: '500+', agents: '25+' },
              { city: 'Los Angeles', properties: '800+', agents: '40+' },
              { city: 'New York', properties: '1200+', agents: '60+' },
              { city: 'Miami', properties: '400+', agents: '20+' },
            ].map((city, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-2xl font-bold text-blue-600 mb-2">{city.city}</div>
                <div className="text-sm text-gray-600 mb-1">{city.properties} Properties</div>
                <div className="text-sm text-gray-600">{city.agents} Agents</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
    </main>
  );
}