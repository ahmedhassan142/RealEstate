'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import PropertyCard from '@/components/PropertyCard';
import { Filter, Grid, List, X, ChevronDown, MapPin, DollarSign, Home, Bed, Bath, Search } from 'lucide-react';
import { Property } from '@/types';
import { getAllProperties, searchProperties } from '@/lib/data';

function ListingsContent() {
  const searchParams = useSearchParams();
  
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [searchInputValue, setSearchInputValue] = useState('');

  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'all',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || '',
    location: searchParams.get('location') || '',
    propertyType: searchParams.get('propertyType') || 'all',
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'newest'
  });

  const propertyTypes = [
    'All Types', 'House', 'Condo', 'Villa', 'Townhouse', 'Penthouse', 'Loft', 'Estate', 'Victorian'
  ];

  const priceRanges = [
    { label: 'Any Price', min: '', max: '' },
    { label: 'Under $200,000', min: '0', max: '200000' },
    { label: '$200,000 - $400,000', min: '200000', max: '400000' },
    { label: '$400,000 - $600,000', min: '400000', max: '600000' },
    { label: '$600,000 - $800,000', min: '600000', max: '800000' },
    { label: '$800,000 - $1M', min: '800000', max: '1000000' },
    { label: '$1M - $2M', min: '1000000', max: '2000000' },
    { label: '$2M+', min: '2000000', max: '' }
  ];

  const locations = [
    'All Locations', 'Malibu, CA', 'New York, NY', 'Miami, FL', 
    'San Francisco, CA', 'Aspen, CO', 'Austin, TX', 'Santa Monica, CA', 'Boston, MA'
  ];

  // Load mock data - only once
  useEffect(() => {
    const properties = getAllProperties();
    setAllProperties(properties);
    setFilteredProperties(properties);
    setSearchInputValue(filters.search);
    setLoading(false);
    setInitialLoadComplete(true);
  }, []);

  // Apply filters only after initial load is complete AND when filters change
  useEffect(() => {
    if (initialLoadComplete) {
      applyFilters();
    }
  }, [filters, initialLoadComplete]);

  const applyFilters = () => {
    if (!allProperties.length) return;
    
    let filtered = [...allProperties];

    // Filter by search term (property title, location, type)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchLower) ||
        p.location.toLowerCase().includes(searchLower) ||
        p.propertyType?.toLowerCase().includes(searchLower) ||
        p.type.toLowerCase().includes(searchLower) ||
        p.address?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by type (sale/rent)
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(p => p.type === filters.type);
    }

    // Filter by price range
    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice));
    }

    // Filter by bedrooms
    if (filters.bedrooms) {
      filtered = filtered.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
    }

    // Filter by bathrooms
    if (filters.bathrooms) {
      filtered = filtered.filter(p => p.bathrooms >= parseInt(filters.bathrooms));
    }

    // Filter by location
    if (filters.location && filters.location !== 'All Locations') {
      filtered = filtered.filter(p => 
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Filter by property type
    if (filters.propertyType && filters.propertyType !== 'all') {
      filtered = filtered.filter(p => 
        p.propertyType?.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        filtered.sort((a, b) => b.bedrooms - a.bedrooms);
        break;
      case 'size':
        filtered.sort((a, b) => b.sqft - a.sqft);
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    setFilteredProperties(filtered);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchTerm = formData.get('search') as string;
    handleFilterChange('search', searchTerm);
    setSearchInputValue(searchTerm);
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInputValue(e.target.value);
    // Optional: Real-time search (uncomment if you want live search)
    // handleFilterChange('search', e.target.value);
  };

  const clearFilters = () => {
    setFilters({
      type: 'all',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      location: '',
      propertyType: 'all',
      search: '',
      sortBy: 'newest'
    });
    setSearchInputValue('');
    setFilteredProperties(allProperties);
  };

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => 
    value && value !== 'all' && key !== 'sortBy'
  );

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

  return (
    <main className="min-h-screen bg-gray-50">
 
      {/* Hero Section */}
      <div 
        className="relative bg-gradient-to-r from-blue-900/90 to-blue-700/90 text-white py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.9), rgba(29, 78, 216, 0.9)), url('/images/hero/listings-hero.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Find Your Perfect Property</h1>
          <p className="text-xl text-blue-100 mb-8">
            Browse our curated collection of premium properties
          </p>
          
          {/* Quick Search Bar - FIXED with white text */}
          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                name="search"
                value={searchInputValue}
                onChange={handleSearchInputChange}
                placeholder="Search by property name, location, or type..."
                className="w-full pl-12 pr-32 py-4 rounded-lg text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </div>
            {filters.search && (
              <p className="text-blue-100 mt-2 text-sm">
                Searching for: "{filters.search}"
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Rest of your component remains exactly the same... */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </h2>
                {hasActiveFilters && (
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Property Status */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Property Status</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleFilterChange('type', 'sale')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      filters.type === 'sale'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    For Sale
                  </button>
                  <button
                    onClick={() => handleFilterChange('type', 'rent')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                      filters.type === 'rent'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    For Rent
                  </button>
                </div>
              </div>

              {/* Property Type */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Home className="w-4 h-4 mr-2" />
                  Property Type
                </h3>
                <div className="space-y-2">
                  {propertyTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleFilterChange('propertyType', type === 'All Types' ? 'all' : type.toLowerCase())}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        filters.propertyType === (type === 'All Types' ? 'all' : type.toLowerCase())
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Price Range
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.label}
                      onClick={() => {
                        handleFilterChange('minPrice', range.min);
                        handleFilterChange('maxPrice', range.max);
                      }}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        filters.minPrice === range.min && filters.maxPrice === range.max
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bedrooms */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Bed className="w-4 h-4 mr-2" />
                  Bedrooms
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {['Any', '1+', '2+', '3+', '4+', '5+'].map((bed) => (
                    <button
                      key={bed}
                      onClick={() => handleFilterChange('bedrooms', bed === 'Any' ? '' : bed.replace('+', ''))}
                      className={`px-3 py-2 rounded-lg text-center transition-colors ${
                        filters.bedrooms === (bed === 'Any' ? '' : bed.replace('+', ''))
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {bed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bathrooms */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Bath className="w-4 h-4 mr-2" />
                  Bathrooms
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {['Any', '1+', '2+', '3+', '4+'].map((bath) => (
                    <button
                      key={bath}
                      onClick={() => handleFilterChange('bathrooms', bath === 'Any' ? '' : bath.replace('+', ''))}
                      className={`px-3 py-2 rounded-lg text-center transition-colors ${
                        filters.bathrooms === (bath === 'Any' ? '' : bath.replace('+', ''))
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {bath}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                  {locations.map((location) => (
                    <button
                      key={location}
                      onClick={() => handleFilterChange('location', location === 'All Locations' ? '' : location)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        filters.location === (location === 'All Locations' ? '' : location)
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Market Insights</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Properties Found</span>
                  <span className="font-bold text-gray-900">{filteredProperties.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Price</span>
                  <span className="font-bold text-gray-900">
                    ${Math.round(filteredProperties.reduce((acc, p) => acc + p.price, 0) / (filteredProperties.length || 1)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">For Sale</span>
                  <span className="font-bold text-gray-900">
                    {filteredProperties.filter(p => p.type === 'sale').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">For Rent</span>
                  <span className="font-bold text-gray-900">
                    {filteredProperties.filter(p => p.type === 'rent').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Header Stats and Controls */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredProperties.length} Properties Found
                  </h2>
                  <p className="text-gray-600">
                    {hasActiveFilters ? 'Based on your filters' : 'All available properties'}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Filter className="w-5 h-5" />
                    <span>Filters</span>
                    {hasActiveFilters && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </button>

                  {/* View Toggle */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-3 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-3 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={filters.sortBy}
                      onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                      className="appearance-none border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                      <option value="size">Largest First</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-600">Active filters:</span>
                    {Object.entries(filters).map(([key, value]) => {
                      if (!value || value === 'all' || key === 'sortBy') return null;
                      
                      let label = value;
                      if (key === 'type') label = value === 'sale' ? 'For Sale' : 'For Rent';
                      if (key === 'propertyType') label = value.charAt(0).toUpperCase() + value.slice(1);
                      if (key === 'search') label = `Search: "${value}"`;
                      if (key === 'minPrice' && value) label = `From $${parseInt(value).toLocaleString()}`;
                      if (key === 'maxPrice' && value) label = `Up to $${parseInt(value).toLocaleString()}`;
                      if (key === 'bedrooms' && value) label = `${value}+ Bedrooms`;
                      if (key === 'bathrooms' && value) label = `${value}+ Bathrooms`;

                      return (
                        <div
                          key={key}
                          className="flex items-center bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm"
                        >
                          <span>{label}</span>
                          <button
                            onClick={() => {
                              if (key === 'search') setSearchInputValue('');
                              handleFilterChange(key, '');
                            }}
                            className="ml-2 hover:text-blue-900"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                    <button
                      onClick={clearFilters}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Properties Grid/List */}
            {loading ? (
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                    <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <Filter className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Properties Found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {hasActiveFilters 
                    ? 'Try adjusting your filters to find more properties'
                    : 'Check back soon for new properties or contact us for personalized assistance'
                  }
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                  {paginatedProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>

                {/* Pagination */}
                {filteredProperties.length > itemsPerPage && (
                  <div className="mt-12 flex flex-col items-center">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        &laquo;
                      </button>
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }

                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium ${
                              currentPage === pageNum
                                ? 'bg-blue-600 text-white'
                                : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        &raquo;
                      </button>
                    </div>
                    
                    <p className="text-gray-600 mt-4 text-sm">
                      Showing {startIndex + 1} - {Math.min(endIndex, filteredProperties.length)} of {filteredProperties.length} properties
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Filters</h2>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Filter Content */}
              <div className="space-y-6">
                {/* Property Status */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Property Status</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleFilterChange('type', 'sale')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                        filters.type === 'sale'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      For Sale
                    </button>
                    <button
                      onClick={() => handleFilterChange('type', 'rent')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                        filters.type === 'rent'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      For Rent
                    </button>
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Property Type</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {propertyTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFilterChange('propertyType', type === 'All Types' ? 'all' : type.toLowerCase())}
                        className={`px-3 py-2 rounded-lg text-center ${
                          filters.propertyType === (type === 'All Types' ? 'all' : type.toLowerCase())
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.label}
                        onClick={() => {
                          handleFilterChange('minPrice', range.min);
                          handleFilterChange('maxPrice', range.max);
                        }}
                        className={`px-3 py-2 rounded-lg text-center ${
                          filters.minPrice === range.min && filters.maxPrice === range.max
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bedrooms & Bathrooms */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Bedrooms</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {['Any', '1+', '2+', '3+', '4+', '5+'].map((bed) => (
                        <button
                          key={bed}
                          onClick={() => handleFilterChange('bedrooms', bed === 'Any' ? '' : bed.replace('+', ''))}
                          className={`px-3 py-2 rounded-lg text-center ${
                            filters.bedrooms === (bed === 'Any' ? '' : bed.replace('+', ''))
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {bed}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Bathrooms</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {['Any', '1+', '2+', '3+', '4+'].map((bath) => (
                        <button
                          key={bath}
                          onClick={() => handleFilterChange('bathrooms', bath === 'Any' ? '' : bath.replace('+', ''))}
                          className={`px-3 py-2 rounded-lg text-center ${
                            filters.bathrooms === (bath === 'Any' ? '' : bath.replace('+', ''))
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {bath}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {locations.map((location) => (
                      <button
                        key={location}
                        onClick={() => handleFilterChange('location', location === 'All Locations' ? '' : location)}
                        className={`block w-full text-left px-3 py-2 rounded-lg ${
                          filters.location === (location === 'All Locations' ? '' : location)
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {location}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex space-x-4">
                  <button
                    onClick={clearFilters}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                  >
                    Show Results
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-50 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let us know your requirements and we'll find the perfect property for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
              Request Custom Search
            </button>
            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50">
              Speak with an Agent
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading properties...</p>
        </div>
      </div>
    }>
      <ListingsContent />
    </Suspense>
  );
}