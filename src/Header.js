import React from 'react';



const Header = () => {
  const marqueeContainer = {
    height: "4vh",
    width: "100%",
    backgroundColor: "grey",
    color: "white",
     position: 'sticky',    
    top: 0,             
  };
  const marqueeContent = {
   textAlign: "center",
  height:"30px",
  position: 'sticky',    
    top: 0,             
}

  return (
    <div>
      <div style={marqueeContainer}>
        <marquee direction="up" scrollamount="3" style={marqueeContent}>
          <p>Sale is Live</p>
          <p>use code:FIRST50 For Extra Discount On Prepaid Orders</p>
        </marquee>
       
      </div>

    </div>
  );
};

export default Header;
