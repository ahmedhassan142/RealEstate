// app/properties/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';

import ContactForm from '@/components/ContactForm';
import { 
  Bed, Bath, Square, MapPin, Heart, Share2, Calendar, 
  Car, Check, Star, Users, Phone, Mail, ArrowLeft,
  Maximize, ChevronLeft, ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getPropertyById, mockProperties } from '@/lib/data';

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params.id as string;
  
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [similarProperties, setSimilarProperties] = useState<any[]>([]);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const foundProperty = getPropertyById(propertyId);
      if (!foundProperty) {
        notFound();
        return;
      }
      
      setProperty(foundProperty);
      
      // Find similar properties (same location or type)
      const similar = mockProperties
        .filter((p:any) => p.id !== propertyId && 
          (p.location === foundProperty.location || p.propertyType === foundProperty.propertyType))
        .slice(0, 3);
      setSimilarProperties(similar);
      
      setLoading(false);
    }, 500);
  }, [propertyId]);

  const nextImage = () => {
    setMainImageIndex(prev => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setMainImageIndex(prev => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
      
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-96 bg-gray-200 rounded-lg mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
                <div className="h-32 bg-gray-200 rounded mb-8"></div>
              </div>
              <div className="h-64 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
        
      </div>
    );
  }

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/listings" className="text-gray-600 hover:text-blue-600">
              Properties
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{property.title}</span>
          </div>
        </div>
      </div>

      {/* Property Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${property.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                {property.type === 'sale' ? 'FOR SALE' : 'FOR RENT'}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {property.propertyType}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {property.title}
            </h1>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{property.address}</span>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900">
                {formatPrice(property.price)}
                {property.type === 'rent' && <span className="text-lg font-normal">/month</span>}
              </div>
              <div className="text-sm text-gray-600">
                {property.type === 'sale' ? 'Sale Price' : 'Monthly Rent'}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-12 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </button>
              <button className="w-12 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative mb-8">
          <div className="relative h-[500px] rounded-2xl overflow-hidden">
            <Image
              src={property.images[mainImageIndex] || '/images/properties/1/1.jpg'}
              alt={property.title}
              fill
              className="object-cover"
              priority
            />
            
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
            
            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
              {mainImageIndex + 1} / {property.images.length}
            </div>
            
            {/* Fullscreen Button */}
            <button className="absolute bottom-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white">
              <Maximize className="w-5 h-5 text-gray-700" />
            </button>
          </div>
          
          {/* Thumbnail Strip */}
          <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
            {property.images.map((image: string, index: number) => (
              <button
                key={index}
                onClick={() => setMainImageIndex(index)}
                className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 ${
                  mainImageIndex === index ? 'border-blue-600' : 'border-transparent'
                }`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2">
            {/* Key Features */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Details</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Bed className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-gray-900">{property.bedrooms}</div>
                  <div className="text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Bath className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-gray-900">{property.bathrooms}</div>
                  <div className="text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Square className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-gray-900">{property.sqft.toLocaleString()}</div>
                  <div className="text-gray-600">Square Feet</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-gray-900">{property.yearBuilt}</div>
                  <div className="text-gray-600">Year Built</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Features & Amenities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {property.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Facts */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Property Facts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Property Type</span>
                    <span className="font-medium text-gray-900">{property.propertyType}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Status</span>
                    <span className="font-medium text-gray-900">{property.status}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Lot Size</span>
                    <span className="font-medium text-gray-900">
                      {property.lotSize ? `${property.lotSize.toLocaleString()} sqft` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Year Built</span>
                    <span className="font-medium text-gray-900">{property.yearBuilt}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Garage</span>
                    <span className="font-medium text-gray-900">3 cars</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Property ID</span>
                    <span className="font-medium text-gray-900">#{property.id}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Information */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Listing Agent</h2>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-6">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src={property.agent.avatar}
                    alt={property.agent.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.agent.name}</h3>
                  <div className="flex items-center mb-4">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="font-medium text-gray-900">4.9</span>
                    <span className="text-gray-600 ml-2">(45 reviews)</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${property.agent.phone}`}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Agent
                    </a>
                    <a
                      href={`mailto:${property.agent.email}`}
                      className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email Agent
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby Amenities */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Nearby Amenities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {property.nearby?.map((amenity: string, index: number) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form & Similar Properties */}
          <div className="space-y-8">
            {/* Contact Form */}
            <ContactForm 
              propertyId={property.id}
              propertyTitle={property.title}
            />

            {/* Schedule Tour */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Schedule a Tour</h3>
              <p className="text-gray-600 mb-4">
                Schedule an in-person or virtual tour of this property
              </p>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                Schedule Tour
              </button>
            </div>

            {/* Mortgage Calculator */}
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mortgage Calculator</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Down Payment (%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="20"
                    className="w-full"
                  />
                  <div className="text-center text-sm text-gray-600 mt-1">20%</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loan Term (years)
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                    <option>15 years</option>
                    <option>30 years</option>
                  </select>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Estimated Monthly Payment</div>
                  <div className="text-2xl font-bold text-gray-900">${Math.round(property.price * 0.8 / 360).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Similar Properties */}
            {similarProperties.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Similar Properties</h3>
                <div className="space-y-4">
                  {similarProperties.map((similar) => (
                    <Link
                      key={similar.id}
                      href={`/properties/${similar.id}`}
                      className="flex items-start space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={similar.images[0]}
                          alt={similar.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 hover:text-blue-600">
                          {similar.title.substring(0, 40)}...
                        </h4>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Bed className="w-3 h-3 mr-1" />
                          <span className="mr-3">{similar.bedrooms} bd</span>
                          <Bath className="w-3 h-3 mr-1" />
                          <span>{similar.bathrooms} ba</span>
                        </div>
                        <div className="font-bold text-gray-900 mt-1">
                          {formatPrice(similar.price)}
                          {similar.type === 'rent' && '/mo'}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/listings"
                  className="block text-center text-blue-600 font-semibold mt-4 hover:text-blue-700"
                >
                  View All Properties →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back to Listings */}
      <div className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <Link
            href="/listings"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to All Properties
          </Link>
        </div>
      </div>

   
    </main>
  );
}