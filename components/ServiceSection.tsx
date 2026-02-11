// components/ServicesSection.tsx
import { Home, Key, Building, Shield, FileText, TrendingUp,Phone } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Property Buying',
      description: 'Find your dream home with our expert guidance and extensive property database.',
      features: ['Property Search', 'Viewing Tours', 'Negotiation']
    },
    {
      icon: <Key className="w-8 h-8" />,
      title: 'Property Selling',
      description: 'Maximize your property value with our marketing expertise and buyer network.',
      features: ['Valuation', 'Marketing', 'Closing']
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Property Management',
      description: 'Professional management services for rental properties and investments.',
      features: ['Tenant Screening', 'Maintenance', 'Rent Collection']
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Legal Services',
      description: 'Complete legal assistance for all real estate transactions and documentation.',
      features: ['Contract Review', 'Title Search', 'Legal Advice']
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Mortgage Services',
      description: 'Get the best mortgage rates and financing options with our banking partners.',
      features: ['Pre-Approval', 'Rate Comparison', 'Application']
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Investment Consulting',
      description: 'Expert advice on real estate investments and portfolio management.',
      features: ['Market Analysis', 'ROI Projection', 'Portfolio Strategy']
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>
              
              <button className="mt-6 text-blue-600 font-semibold flex items-center group-hover:text-blue-700">
                Learn More
                <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Custom Solutions?</h3>
              <p className="text-gray-600 mb-6">
                Our team of experts can create tailored real estate solutions 
                for your specific requirements, whether you're a first-time buyer 
                or an experienced investor.
              </p>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Get Free Consultation
              </button>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-white p-8 rounded-xl">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call us anytime</p>
                  <p className="text-xl font-bold text-gray-900">(555) 123-4567</p>
                </div>
              </div>
              <p className="text-gray-600">
                Available 24/7 for emergency property inquiries and consultations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;