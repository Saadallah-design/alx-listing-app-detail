import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import Image from 'next/image'
import PropertyTabs from "./PropertyTabs";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {

  const singleImageSource = property.thumbimageProps.image;


  // Using a helper function to get the actual string src
  const getImageUrl = (imageSource) => {
    return typeof imageSource === 'string' ? imageSource : imageSource.src;
};

const mainImage = getImageUrl(singleImageSource);

// Create an array of 4 side images by duplicating the main image
const sideImages = Array(4).fill(mainImage);


  return (
    // This is the main container wrapper 
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">


    {/* Start of the section starts from here */}

    {/* 1. Header (Name, Rating, Location) */}
    <section className="mb-6">
    <h1 className="text-4xl font-extrabold text-gray-900">
          {property.name}
        </h1>
        {/* Horizontal alignment using flex */}
        <div className="flex items-center space-x-4 mt-2 text-base text-gray-600">
          
          {/* Rating */}
          <span className="flex items-center text-yellow-600 font-semibold">
            {/* The '⭐' is a simple way to represent a star icon */}
            ⭐ {property.rating}
          </span>
          
          <span>·</span> {/* Separator dot */}
          
          {/* Location */}
          <span className="hover:underline cursor-pointer">
            {property.address.city}, {property.address.country}
          </span>
        </div>
    </section>

    {/* 2. Image Grid */}
<section className="mb-8">
        {/* Use grid for desktop view */}
        <div className="grid grid-cols-1 md:grid-cols-5 md:grid-rows-2 gap-2 h-96 overflow-hidden rounded-xl">
          <Image
            src={mainImage} // Assuming property.image is the main URL
            alt={property.name}
            className="col-span-1 md:col-span-3 md:row-span-2 w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          {sideImages.map((imgSrc, index) => (
            <Image
              key={index}
              src={imgSrc}
              alt={`Property view ${index + 1}`}
              // Hide these on smaller screens
              className="hidden md:block col-span-1 row-span-1 w-full h-full object-cover"
            />
          ))}

        </div>
      </section>

    {/* 3. Main Content & Booking Grid */}

    <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">
{/* LEFT COLUMN: Main Info (2/3 width on large screens) */}
<div className="lg:col-span-2">
          
          {/* A. Property Details & Host Info */}
          <div className="pb-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold">
              Entire home hosted by Jane Doe
            </h2>
            <p className="text-lg text-gray-700 mt-1">
              {/* Replace with actual data, e.g., guests, beds, baths */}
              {property.offers.occupants} guests · {property.offers.bed} bedrooms · {property.offers.shower} baths 
            </p>
          </div>
          
          {/* B. Description, Amenities, Reviews (Content will be added in later steps) */}
          <PropertyTabs property={property} />
        </div>

        {/* RIGHT COLUMN: Booking Card (1/3 width on large screens) */}
        <div className="lg:col-span-1">
          {/* CRITICAL: sticky top-4 keeps the booking card visible as user scrolls */}
          <div className="sticky top-4">
            <BookingSection price={property.price} />
          </div>
        </div>
    </section>

    
      {/* <div className="flex items-center space-x-2 mt-2">
        <span className="text-yellow-500">{property.rating} stars</span>
        <span>{property.address.city}, {property.address.country}</span>
      </div> */}

      {/* Image Grid */}
      {/* <div className="grid grid-cols-2 gap-4 mt-4">
        <img src={property.thumbimageProps} alt={property.name} className="col-span-2 w-full h-96 object-cover rounded-lg" /> */}
        {/* Add more images */}
      {/* </div> */}

      {/* Description */}
      {/* <div className="mt-4">
        <h2 className="text-2xl font-semibold">Description</h2>
        <p>{property.description}</p>
      </div> */}

      {/* Amenities */}
      {/* <div className="mt-4">
        <h2 className="text-2xl font-semibold">What this place offers</h2>
        <ul className="flex flex-wrap space-x-4">
          {property.category.map((amenity, index) => (
            <li key={index} className="bg-gray-200 p-2 rounded-md">
              {amenity}
            </li>
          ))}
        </ul>
      </div> */}
      
      </div>
    
  );
};

export default PropertyDetail;