'use client';

import { useState, useEffect } from 'react';

import AgentCard from '@/components/AgentCard';
import { Search, Filter, Star, Award, TrendingUp, Users, CheckCircle, Phone, Mail, Calendar } from 'lucide-react';
import { Agent } from '@/types';
import { getAllAgents, getTopAgents } from '@/lib/data';

export default function AgentsPage() {
  const [allAgents, setAllAgents] = useState<Agent[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInputValue, setSearchInputValue] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);

  const specialties = [
    'All Specialties',
    'Luxury Homes',
    'Commercial',
    'Residential',
    'Investment',
    'Waterfront',
    'First-time Buyers',
    'Family Homes'
  ];

  const experienceRanges = [
    { label: 'All Experience', value: 'all' },
    { label: '1-5 Years', value: '1-5' },
    { label: '5-10 Years', value: '5-10' },
    { label: '10+ Years', value: '10+' }
  ];

  // Load mock data - only once
  useEffect(() => {
    const agents = getAllAgents();
    setAllAgents(agents);
    setFilteredAgents(agents);
    setLoading(false);
    setInitialLoadComplete(true);
  }, []);

  // Apply filters only after initial load is complete AND when filters change
  useEffect(() => {
    if (initialLoadComplete) {
      filterAgents();
    }
  }, [searchTerm, selectedSpecialty, experienceFilter, initialLoadComplete]);

  const filterAgents = () => {
    if (!allAgents.length) return;
    
    let filtered = [...allAgents];

    // Search filter - search across multiple fields
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(agent =>
        agent.name.toLowerCase().includes(searchLower) ||
        agent.title.toLowerCase().includes(searchLower) ||
        agent.specialty.some(s => s.toLowerCase().includes(searchLower)) ||
        agent.bio.toLowerCase().includes(searchLower) ||
        //@ts-ignore
        agent.location?.toLowerCase().includes(searchLower) ||
        //@ts-ignore
        agent.license?.toLowerCase().includes(searchLower)
      );
    }

    // Specialty filter
    if (selectedSpecialty !== 'all') {
      filtered = filtered.filter(agent =>
        agent.specialty.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase()))
      );
    }

    // Experience filter
    if (experienceFilter !== 'all') {
      filtered = filtered.filter(agent => {
        const years = parseInt(agent.experience);
        switch (experienceFilter) {
          case '1-5': return years >= 1 && years <= 5;
          case '5-10': return years >= 5 && years <= 10;
          case '10+': return years >= 10;
          default: return true;
        }
      });
    }

    setFilteredAgents(filtered);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInputValue(value);
    setSearchTerm(value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSearchInputValue('');
    setSelectedSpecialty('all');
    setExperienceFilter('all');
    setFilteredAgents(allAgents);
  };

  const stats = [
    { icon: <Users className="w-6 h-6" />, value: `${allAgents.length}+`, label: 'Expert Agents' },
    { icon: <Award className="w-6 h-6" />, value: '15+', label: 'Years Experience' },
    { icon: <Star className="w-6 h-6" />, value: '98%', label: 'Client Satisfaction' },
    { icon: <TrendingUp className="w-6 h-6" />, value: '2,500+', label: 'Properties Sold' },
  ];

  const topAgents = getTopAgents(3);

  return (
    <main className="min-h-screen bg-white">
      
      {/* Hero Section - FIXED with white text */}
      <div 
        className="relative bg-gradient-to-r from-blue-900/90 to-blue-700/90 text-white py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.9), rgba(29, 78, 216, 0.9)), url('/images/hero/agents-hero.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Meet Our Expert Team</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl">
            Our dedicated agents bring years of experience and local market knowledge to help you achieve your real estate goals
          </p>
          
          {/* Search Bar - FIXED with white text */}
          <div className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                value={searchInputValue}
                onChange={handleSearchChange}
                placeholder="Search agents by name, specialty, location, or expertise..."
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
            </div>
            {searchTerm && (
              <p className="text-blue-100 mt-2 text-sm">
                Searching for: "{searchTerm}"
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center space-x-2">
                  <div className="text-blue-600">{stat.icon}</div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rest of the component remains the same... */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filter Agents
                </h2>
                {(searchTerm || selectedSpecialty !== 'all' || experienceFilter !== 'all') && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Specialty Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Specialty</h3>
                <div className="space-y-2">
                  {specialties.map((specialty) => (
                    <button
                      key={specialty}
                      onClick={() => setSelectedSpecialty(specialty === 'All Specialties' ? 'all' : specialty)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedSpecialty === (specialty === 'All Specialties' ? 'all' : specialty)
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {specialty}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Experience</h3>
                <div className="space-y-2">
                  {experienceRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => setExperienceFilter(range.value)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        experienceFilter === range.value
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Filters */}
              {(selectedSpecialty !== 'all' || experienceFilter !== 'all' || searchTerm) && (
                <div className="pt-6 border-t border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-3">Active Filters</h3>
                  <div className="space-y-2">
                    {selectedSpecialty !== 'all' && (
                      <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-lg">
                        <span className="text-blue-700 text-sm">Specialty: {selectedSpecialty}</span>
                        <button
                          onClick={() => setSelectedSpecialty('all')}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </div>
                    )}
                    {experienceFilter !== 'all' && (
                      <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-lg">
                        <span className="text-blue-700 text-sm">Experience: {
                          experienceRanges.find(r => r.value === experienceFilter)?.label
                        }</span>
                        <button
                          onClick={() => setExperienceFilter('all')}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </div>
                    )}
                    {searchTerm && (
                      <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-lg">
                        <span className="text-blue-700 text-sm">Search: "{searchTerm}"</span>
                        <button
                          onClick={() => {
                            setSearchTerm('');
                            setSearchInputValue('');
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Top Agents */}
            <div className="mt-6 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Performing Agents</h3>
              <div className="space-y-4">
                {topAgents.map((agent) => (
                  <div key={agent.id} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-blue-100 flex items-center justify-center">
                        <span className="font-bold text-blue-600">{agent.name.charAt(0)}</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">{agent.name}</h4>
                      <div className="flex items-center">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm text-gray-600">{agent.rating} rating</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">{agent.propertiesSold}</div>
                      <div className="text-xs text-gray-500">Sold</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Why Choose Our Agents?</h3>
              <div className="space-y-3">
                {[
                  'Local market expertise',
                  'Proven track record',
                  'Professional certifications',
                  '24/7 availability',
                  'Personalized service',
                  'Negotiation experts',
                  'Technology-driven approach',
                  'Multilingual support'
                ].map((item, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Agents Grid */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredAgents.length} Expert Agents
                  </h2>
                  <p className="text-gray-600">
                    {searchTerm || selectedSpecialty !== 'all' || experienceFilter !== 'all' 
                      ? 'Based on your filters' 
                      : 'All our professional agents'}
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0 flex items-center space-x-4">
                  <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Consultation
                  </button>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Need Help Choosing?
                  </button>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                    <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredAgents.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Agents Found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {searchTerm 
                    ? `No agents match "${searchTerm}". Try different keywords.`
                    : 'Try adjusting your filters to find more agents'
                  }
                </p>
                <button
                  onClick={clearFilters}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            )}

            {/* Join Our Team */}
            <div className="mt-12 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Join Our Team</h2>
                    <p className="text-blue-100 mb-6">
                      Are you an experienced real estate professional looking to grow your career? 
                      Join our team of industry leaders and benefit from our extensive resources, 
                      training programs, and market presence.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                        View Career Opportunities
                      </button>
                      <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
                        Submit Your Resume
                      </button>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-4">Benefits & Perks</h3>
                    <div className="space-y-3">
                      {[
                        'Competitive commission structure',
                        'Comprehensive health benefits',
                        'Ongoing training & development',
                        'Marketing support & resources',
                        'Leads generation program',
                        'Flexible work arrangements',
                        'Technology tools provided',
                        'Career advancement opportunities'
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-center text-blue-100">
                          <div className="w-2 h-2 bg-blue-300 rounded-full mr-3"></div>
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Selection Guide */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Choose the Right Agent</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the perfect match for your real estate needs with our expert guide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Define Your Needs',
                description: 'Are you buying, selling, or investing? Knowing your goals helps match you with the right specialist.'
              },
              {
                step: '02',
                title: 'Check Experience',
                description: 'Look for agents with proven track records in your specific market and property type.'
              },
              {
                step: '03',
                title: 'Review Credentials',
                description: 'Verify certifications, awards, and client testimonials to ensure quality service.'
              },
              {
                step: '04',
                title: 'Schedule Consultation',
                description: 'Meet potential agents to discuss strategy, communication style, and approach.'
              }
            ].map((guide, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-4">{guide.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{guide.title}</h3>
                <p className="text-gray-600">{guide.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Contact */}
      <div className="bg-gradient-to-r from-blue-50 to-white border-t border-blue-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Immediate Assistance?</h3>
                <p className="text-gray-600">Our team is ready to help you right now</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a
                  href="tel:5551234567"
                  className="flex flex-col items-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
                  <p className="text-blue-600 font-semibold">(555) 123-4567</p>
                  <p className="text-gray-600 text-sm mt-2">Available 24/7</p>
                </a>
                <a
                  href="mailto:info@estatepro.com"
                  className="flex flex-col items-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Email Us</h4>
                  <p className="text-blue-600 font-semibold">info@estatepro.com</p>
                  <p className="text-gray-600 text-sm mt-2">Response within 2 hours</p>
                </a>
                <button
                  onClick={() => window.location.href = '/contact'}
                  className="flex flex-col items-center p-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">Schedule Meeting</h4>
                  <p className="text-blue-100 font-semibold">Book Consultation</p>
                  <p className="text-blue-200 text-sm mt-2">Online scheduling available</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}