// app/contact/page.tsx
'use client';

import { useState } from 'react';

import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageSquare, HelpCircle } from 'lucide-react';

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState('general');

  const contactOptions = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      description: 'Speak directly with our team',
      details: ['(555) 123-4567', 'Available 24/7 for emergencies'],
      action: 'tel:5551234567'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      description: 'Send us a detailed message',
      details: ['info@estatepro.com', 'Response within 2 hours'],
      action: 'mailto:info@estatepro.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Office',
      description: 'Meet us in person',
      details: ['123 Real Estate Ave, San Francisco', 'Mon-Fri: 9am-6pm'],
      action: '/location'
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Live Chat',
      description: 'Instant messaging support',
      details: ['Available 9am-9pm EST', 'Click to start chat'],
      action: '#chat'
    },
  ];

  const faqs = [
    {
      question: 'How quickly will I get a response?',
      answer: 'We respond to all inquiries within 2 hours during business hours. For urgent matters, call us directly.'
    },
    {
      question: 'Do you offer virtual property tours?',
      answer: 'Yes! We provide 360° virtual tours for all our listed properties. Contact us to schedule a virtual viewing.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'We serve major metropolitan areas across the United States with offices in San Francisco, LA, NYC, and Miami.'
    },
    {
      question: 'How do I schedule a property viewing?',
      answer: 'You can schedule viewings through our website, by calling us, or by visiting any of our offices.'
    }
  ];

  return (
    <main className="min-h-screen bg-white">
  
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100">
            We're here to help you with all your real estate needs
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Contact Options */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <div className="space-y-4">
                {contactOptions.map((option, index) => (
                  <a
                    key={index}
                    href={option.action}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {option.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 group-hover:text-blue-700">{option.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                        <div className="mt-2 space-y-1">
                          {option.details.map((detail, idx) => (
                            <p key={idx} className="text-sm text-gray-700">{detail}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Business Hours</h3>
              </div>
              <div className="space-y-3">
                {[
                  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                  { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                  { day: 'Emergency', hours: '24/7 Available' },
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <span className="font-medium text-gray-700">{schedule.day}</span>
                    <span className="text-gray-600">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <HelpCircle className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Quick Questions</h3>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
                <button className="w-full text-center text-blue-600 font-semibold py-2 hover:text-blue-700">
                  View All FAQs →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-2xl p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
              <p className="text-gray-600 mb-6">
                Fill out the form below and our team will get back to you within 24 hours. 
                For urgent inquiries, please call us directly.
              </p>
              
              {/* Inquiry Type Tabs */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { id: 'general', label: 'General Inquiry' },
                  { id: 'viewing', label: 'Schedule Viewing' },
                  { id: 'valuation', label: 'Property Valuation' },
                  { id: 'agent', label: 'Agent Inquiry' },
                  { id: 'support', label: 'Customer Support' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Contact Form */}
              <ContactForm />
            </div>

            {/* Response Time Guarantee */}
            <div className="bg-gradient-to-r from-green-50 to-white border border-green-200 rounded-2xl p-8">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                  <Clock className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Response Time Guarantee</h3>
                  <p className="text-gray-600 mb-4">
                    We guarantee a response within 2 hours during business hours. 
                    If we don't respond in time, you'll receive a $100 credit towards your next service.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Phone Calls', value: '15 min' },
                      { label: 'Email Response', value: '2 hours' },
                      { label: 'Form Submissions', value: '24 hours' },
                      { label: 'Emergency', value: 'Immediate' },
                    ].map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-green-600">{item.value}</div>
                        <div className="text-sm text-gray-600">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Team Availability */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="font-semibold text-gray-900">Expert Agents</div>
                <p className="text-sm text-gray-600 mt-1">Ready to assist you</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="font-semibold text-gray-900">Support</div>
                <p className="text-sm text-gray-600 mt-1">Emergency line available</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
                <div className="font-semibold text-gray-900">Office Locations</div>
                <p className="text-sm text-gray-600 mt-1">Nationwide coverage</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Real Estate Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're buying, selling, or investing, we're here to guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Schedule Free Consultation
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              View Available Properties
            </button>
          </div>
        </div>
      </div>

      
    </main>
  );
}