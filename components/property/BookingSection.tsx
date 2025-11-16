import React from "react";


// The price prop is passed down from the PropertyDetail component
const BookingSection: React.FC<{ price: number }> = ({ price }) => {

  // Static placeholder for demonstration
  // const numberOfNights = 5; 
  // const totalPayment = price * numberOfNights;


    return (
      <div className="bg-white p-6 shadow-md rounded-lg">
        
        {/* Price Display */}
        <h3 className="text-xl font-semibold">${price}/night</h3>

        {/* Date Inputs - Styled with Tailwind for border and padding */}
        <div className="mt-4">
          <label>Check-in</label>
          <input type="date" className="border p-2 w-full mt-2" />
        </div>
        <div className="mt-4">
          <label>Check-out</label>
          <input type="date" className="border p-2 w-full mt-2" />
        </div>
  
        {/* Total payment */}
        <div className="mt-4">
          <p>Total payment: <strong>${price * 7}</strong></p>
        </div>
  
        {/* Reserve button */}
        <button className="mt-4 bg-green-500 text-white py-2 px-4 rounded-md">Reserve now</button>
      </div>
    );
  };
  
  export default BookingSection;