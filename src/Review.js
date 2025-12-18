import React from 'react';
import R1 from './R1.png';
import R2 from './R2.png';
import R4 from './R4.png';
import R3 from './R3.png';


const Review = () => {
  return (
    <div style={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:"3%",}}>
        <div style={{width:"45%",height:"70vh"}}>
        <img src={R1}  style={{width:"100%",height:"70vh"}}/>
        </div>
        <div style={{width:"45%",height:"70vh",backgroundColor:"#e8e6e6ff"}}>
            <h3 style={{fontFamily:"initial",color:"orange",marginLeft:"1rem"}}>REVIEWS</h3>
            <h1 style={{fontFamily:"initial",marginLeft:"1rem",fontSize:"40px"}}>Don’t Just Take Our Word for It</h1>
            <h4 style={{fontFamily:"initial",marginLeft:"1rem"}}> Find Out What Our Customers Say About Emma’s Best Mattress In India</h4>
            <img src={R4}  style={{width:"60%",height:"5vh",marginLeft:"1rem"}}></img>
             <img src={R3}  style={{width:"50%",height:"40vh",marginLeft:"10rem",marginTop:"1rem"}}></img>




        </div>
    </div>
  )
}

export default Review