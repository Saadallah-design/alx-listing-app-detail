
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PropertyProps } from "@/interfaces"; // Assuming your interfaces are here

// pages/property/[id].tsx

// (Imports from step 2 go here)

export default function PropertyPage() {
    const router = useRouter();
    
    // Destructure the dynamic segment from the URL query
    const { id } = router.query;
  
    // 1. Show loading state until the router has processed the URL
    if (!router.isReady) {
      return <div className="p-8 text-center">Loading...</div>;
    }
    
    // Ensure 'id' is a string for searching (Next.js query can sometimes be string or string[])
    const propertyId = typeof id === 'string' ? id : '';
  
    // 2. Search the sample data for a match
    // We'll use a robust matching logic (slug vs. name)
    const property = PROPERTYLISTINGSAMPLE.find(
      (item: PropertyProps) => item.name.toLowerCase().replace(/\s/g, '-') === propertyId.toLowerCase()
    );
  
    // 3. Handle 'Property Not Found'
    if (!property) {
      return (
        <div className="text-center p-12 text-xl text-red-700">
          Property not found with ID: **{propertyId}**
        </div>
      );
    }
  
    // 4. Render the detail component with the found data
    return (
      <div>
        <PropertyDetail property={property} />
      </div>
    );
  }