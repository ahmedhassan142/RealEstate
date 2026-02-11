// components/AgentCard.tsx
import { Phone, Mail, Star, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { Agent } from '@/types';

interface AgentCardProps {
  agent: Agent;
}

const AgentCard = ({ agent }: AgentCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Agent Image */}
      <div className="relative h-64 w-full">
        <Image
          src={agent.avatar}
          alt={agent.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
            Top Agent
          </span>
        </div>
      </div>

      {/* Agent Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
            <p className="text-gray-600">{agent.title}</p>
          </div>
          <div className="flex items-center">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 font-semibold">{agent.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {agent.bio}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{agent.propertiesSold}+</div>
            <div className="text-sm text-gray-600">Properties Sold</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{agent.experience}</div>
            <div className="text-sm text-gray-600">Experience</div>
          </div>
        </div>

        {/* Specialties */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties</h4>
          <div className="flex flex-wrap gap-2">
            {agent.specialty.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Buttons */}
        <div className="space-y-3">
          <a
            href={`tel:${agent.phone}`}
            className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Agent
          </a>
          <a
            href={`mailto:${agent.email}`}
            className="flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            <Mail className="w-4 h-4 mr-2" />
            Send Email
          </a>
        </div>

        {/* Verification Badge */}
        <div className="mt-6 pt-6 border-t border-gray-100 flex items-center text-sm text-gray-600">
          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
          <span>Verified Agent</span>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;