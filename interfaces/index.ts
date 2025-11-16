import { StaticImageData } from "next/image";


interface PropertySpecs {
  numBeds: number;
  numBaths: number;
  maxGuests: number;
}

interface thumbimageProps {
  image: StaticImageData | string;
  width: number;
  height: number;
  alt: string;
}

export interface PropertyProps {
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  thumbimageProps: thumbimageProps;
  discount?: string;
  description: string;
  specs: PropertySpecs;
  host: {
    name: string;
    avatarUrl: string; // For the Review/Host sections
    isSuperhost: boolean;
  };
}
export interface PropertyListingProps {
  properties: PropertyProps[];
}