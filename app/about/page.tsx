// app/about/page.tsx

import { Award, Users, Target, Heart, Shield, TrendingUp, Calendar, Globe } from 'lucide-react';

export default function AboutPage() {
  // const teamMembers = [
  //   {
  //     name: 'Sarah Johnson',
  //     role: 'CEO & Founder',
  //     experience: '15 years',
  //     specialty: 'Luxury Real Estate',
  //     image: '/images/team/sarah.jpg',
  //     bio: 'Founded EstatePro with a vision to transform real estate services.'
  //   },
  //   {
  //     name: 'Michael Chen',
  //     role: 'Head of Sales',
  //     experience: '12 years',
  //     specialty: 'Commercial Properties',
  //     image: '/images/team/michael.jpg',
  //     bio: 'Led sales teams to record-breaking performance for 5 consecutive years.'
  //   },
  //   {
  //     name: 'Emily Rodriguez',
  //     role: 'Lead Agent',
  //     experience: '10 years',
  //     specialty: 'Residential Properties',
  //     image: '/images/team/emily.jpg',
  //     bio: 'Specializes in helping families find their perfect dream homes.'
  //   },
  //   {
  //     name: 'David Wilson',
  //     role: 'Legal Director',
  //     experience: '18 years',
  //     specialty: 'Real Estate Law',
  //     image: '/images/team/david.jpg',
  //     bio: 'Ensures all transactions are legally sound and client-protected.'
  //   },
  // ];

  const milestones = [
    { year: '2008', title: 'Company Founded', description: 'Started with a single office in San Francisco' },
    { year: '2012', title: 'First 1000 Properties', description: 'Sold our 1000th property' },
    { year: '2015', title: 'National Expansion', description: 'Opened offices in LA and NYC' },
    { year: '2018', title: 'Award Recognition', description: 'Received "Best Real Estate Agency" award' },
    { year: '2021', title: 'Digital Transformation', description: 'Launched virtual tour platform' },
    { year: '2024', title: 'Market Leader', description: 'Became #1 in customer satisfaction' },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Client First',
      description: 'Your needs always come first in every decision we make.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Integrity',
      description: 'We believe in complete transparency and honesty.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Striving for the highest standards in everything we do.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Collaboration',
      description: 'Working together to achieve the best results.'
    },
  ];

  return (
    <main className="min-h-screen bg-white">
     
    {/* Hero Section */}
<div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden">
  {/* Background Image with Overlay */}
  <div 
    className="absolute inset-0"
    style={{
      backgroundImage: `url('/images/hero/about-hero.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}
  >
    <div className="absolute inset-0 bg-blue-900/70"></div>
  </div>
  
  <div className="container mx-auto px-4 py-24 relative z-10">
    <div className="max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
      <p className="text-xl text-blue-100 mb-8">
        For over 15 years, we've been helping people find their dream homes 
        and make smart real estate investments.
      </p>
      <div className="flex flex-wrap gap-6">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Founded in 2008</span>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5" />
          <span>50+ Expert Agents</span>
        </div>
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5" />
          <span>15+ Industry Awards</span>
        </div>
      </div>
    </div>
  </div>
</div>

      {/* Mission & Vision */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6">
              To simplify the real estate journey by providing exceptional service, 
              expert guidance, and innovative solutions that empower our clients to 
              make confident property decisions.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <Target className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900">Clear Vision</h3>
                  <p className="text-gray-600">Guiding you through every step with clarity and purpose</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <TrendingUp className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900">Growth Focused</h3>
                  <p className="text-gray-600">Helping you build wealth through strategic investments</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 opacity-90"></div>
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-white text-center">
                <Globe className="w-16 h-16 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">Global Vision, Local Expertise</h3>
                <p className="text-blue-100">
                  Combining international market insights with deep local knowledge
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision we make and every service we provide
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      {/* <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Leadership</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our experienced team brings together decades of real estate expertise
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64 bg-gray-200">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-blue-200">{member.role}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                    {member.experience}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    {member.specialty}
                  </span>
                </div>
                <p className="text-gray-600">{member.bio}</p>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="w-full text-blue-600 font-semibold hover:text-blue-700">
                    View Profile →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* Milestones Timeline */}
      <div className="bg-gradient-to-r from-blue-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600">Key milestones in our growth story</p>
          </div>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 hidden md:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Year */}
                  <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg z-10 mb-4 md:mb-0">
                    {milestone.year}
                  </div>
                  
                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats & Achievements */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-12 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">By The Numbers</h2>
            <p className="text-blue-100">Our impact and achievements over the years</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '2,500+', label: 'Properties Sold' },
              { value: '5,000+', label: 'Happy Clients' },
              { value: '98%', label: 'Satisfaction Rate' },
              { value: '15+', label: 'Industry Awards' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Involvement */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-800 opacity-90"></div>
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-white text-center">
                  <Heart className="w-16 h-16 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Giving Back</h3>
                  <p className="text-green-100">
                    We believe in supporting the communities we serve
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Community Commitment</h2>
              <p className="text-lg text-gray-600 mb-6">
                Beyond real estate, we're committed to making a positive impact in our 
                communities through various initiatives and partnerships.
              </p>
              <div className="space-y-4">
                {[
                  'Annual housing charity drives',
                  'Scholarships for local students',
                  'Environmental sustainability programs',
                  'Support for local small businesses'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    
    </main>
  );
}