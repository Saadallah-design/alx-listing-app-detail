// components/property/ReviewSection.tsx
import React from 'react';

// Interface for a single review item
interface ReviewProps {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

// Helper component to render stars based on the rating number
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const maxStars = 5;
  const fullStars = Math.floor(rating);
  const starsArray = Array(maxStars).fill('☆'); // Default empty star

  for (let i = 0; i < fullStars; i++) {
    starsArray[i] = '★'; // Full star
  }

  return (
    <div className="flex text-yellow-500 text-lg">
      {starsArray.map((star, index) => (
        <span key={index} className={star === '★' ? 'text-yellow-500' : 'text-gray-300'}>
          {star}
        </span>
      ))}
    </div>
  );
};


const ReviewSection: React.FC<{ reviews: ReviewProps[] }> = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className="mt-8 p-4 text-gray-500 border rounded-lg">
        No reviews have been submitted for this property yet.
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-6">{reviews.length} Reviews</h3>
      
      {/* Grid to display reviews side-by-side on desktop (2 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {reviews.map((review, index) => (
          <div key={index} className="flex flex-col">
            
            {/* User Header (Avatar, Name, Rating) */}
            <div className="flex items-center mb-3">
              {/* Profile Picture */}
              <img 
                src={review.avatar || 'https://via.placeholder.com/150'} // Fallback placeholder
                alt={review.name} 
                className="w-12 h-12 rounded-full object-cover mr-4 border border-gray-200" 
              />
              <div>
                <p className="font-bold text-gray-900">{review.name}</p>
                {/* Rating Stars Component */}
                <StarRating rating={review.rating} />
              </div>
            </div>
            
            {/* Review Content */}
            <p className="text-gray-700 leading-relaxed text-sm">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;