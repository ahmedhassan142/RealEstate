// components/PropertyCard.tsx
'use client';

import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { Property } from '@/types';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Property Image */}
      <div className="relative h-64 w-full">
        <Image
          src={property.images[0] || '/images/properties/1/1.jpg'}
          alt={property.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${property.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
            {property.type === 'sale' ? 'FOR SALE' : 'FOR RENT'}
          </span>
        </div>
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-black/70 text-white rounded-lg text-lg font-bold">
            ${property.price.toLocaleString()}
            {property.type === 'rent' && <span className="text-sm font-normal">/mo</span>}
          </span>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        <Link href={`/properties/${property.id}`}>
          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors mb-2">
            {property.title}
          </h3>
        </Link>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {property.description}
        </p>

        {/* Property Features */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center space-x-1">
            <Bed className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 font-medium">{property.bedrooms}</span>
            <span className="text-gray-500 text-sm ml-1">Beds</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Bath className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 font-medium">{property.bathrooms}</span>
            <span className="text-gray-500 text-sm ml-1">Baths</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Square className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 font-medium">{property.sqft.toLocaleString()}</span>
            <span className="text-gray-500 text-sm ml-1">Sqft</span>
          </div>
        </div>

        {/* View Details Button */}
        <div className="mt-6">
          <Link
            href={`/properties/${property.id}`}
            className="block w-full text-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;