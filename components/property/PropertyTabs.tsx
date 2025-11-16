// components/property/PropertyTabs.tsx
import React, { useState } from 'react';
import { PropertyProps } from '@/interfaces/index'

import ReviewSection from '@/components/property/ReviewSection'



// Define a simple Host Info component for placeholder content
const HostInfo: React.FC<{ hostName: string }> = ({ hostName }) => (
    <div className="flex items-center space-x-4 p-4 border rounded-lg">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-lg font-semibold">
            {hostName[0]}
        </div>
        <div>
            <h4 className="text-lg font-bold">Hosted by {hostName}</h4>
            <p className="text-sm text-gray-500">Superhost · 5 years hosting</p>
        </div>
    </div>
);


const TABS = ['Description', 'Amenities', 'Reviews', 'About Host'];

const PropertyTabs: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  
  // Dummy data for the host and reviews for now
  const hostName = "Alex Smith";
  const dummyReviews = [
    { name: "John Doe", avatar: "URL", rating: 5, comment: "Amazing place, highly recommend!" },
    { name: "Jane R.", avatar: "URL", rating: 4, comment: "Clean and great location." },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Description':
        return (
          <p className="text-gray-700 leading-relaxed p-4">
            {property.description}
          </p>
        );
      case 'Amenities':
        return (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 p-4">
            {property.category.map((amenity, index) => (
              <li key={index} className="flex items-center space-x-3 text-gray-800">
                <span className="text-green-500">✔</span>
                <span>{amenity}</span>
              </li>
            ))}
          </ul>
        );
      case 'Reviews':
        return <ReviewSection reviews={dummyReviews} />;
        
      case 'About Host':
        return <HostInfo hostName={hostName} />;
        
      default:
        return null;
    }
  };

  return (
    <div className="mt-8">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 space-x-4">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              pb-3 px-1 text-lg font-semibold transition-colors duration-200
              ${activeTab === tab
                ? 'text-black border-b-2 border-black'
                : 'text-gray-500 hover:text-gray-800'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="py-6">
        {renderContent()}
      </div>
    </div>
  );
};

export default PropertyTabs;