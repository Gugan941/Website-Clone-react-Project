import React from 'react';
import Shruthi from './Shruthi.png';
import Ship from './Ship.png';
import logo3 from './logo3.png';
const Image = () => {
    const acontainer={
      
        marginLeft:"25%"
    }
  return (
    <div>
        <img src={Shruthi} alt='Main' style={{ height: "80vh" , width:"100%"}} /> 
         <img src={Ship} alt='Main' style={{ height: "12vh" , width:"100%"}} />
       <div style={acontainer} >
         <img src={logo3} alt='logo' style={{textAlign:"center",marginTop:"5%",marginLeft:"22%",height:"120px",width:"250px"}}/>
         <h1 style={{fontFamily:"initial",fontSize:"40px",marginLeft:"19%"}}>Customer Service</h1>
         <h1 style={{fontFamily:"initial",fontSize:"35px",marginLeft:"5%"}}>Excellence Award - 2024 ESCDA, France</h1>
         <h4  style={{fontFamily:"initial",marginLeft:"7%",color:"gray"}}>#1 Comfort | #1 Support | #1 Value for Price Paid | #1 Warranty | #1 Durability</h4>
        
       </div>
        <h1 style={{fontFamily:"initial",fontSize:"40px",marginLeft:"33%",marginTop:"5%"}}>Mattress of the Superstars</h1>
    </div>
  )
}

export default Image