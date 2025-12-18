import React, { useRef } from 'react';
import Img1 from './Img1.png';
import Img2 from './Img2.png';
import Img3 from './Img3.png';
import Img4 from './Img4.png';
import Img5 from './Img5.png';
import Star from './Star.png';


const CardCarousel = () => {
     const scrollRef = useRef(null);
    const items = [
         { title: "Emma Hybrid Mattress", desc: "A scenic view of mountains.", src: Img1 ,src1:Star},
            { title: "Emma Black Matters", desc: "A scenic view of mountains.", src: Img2 ,src1:Star},
             { title: "Emma Original Matters", desc: "A scenic view of mountains.", src: Img3 ,src1:Star},
              { title: "Emma Latex II Matters", desc: "A scenic view of mountains.", src: Img4 ,src1:Star},
               { title: "Emma Wave II Matters", desc: "A scenic view of mountains.", src: Img5 ,src1:Star },

    ]
   const containerStyle = {
    display: "flex",
    overflowX: "auto",
  
    gap: "20px",
    padding: "20px",
    scrollBehavior: "smooth",

  };
   const cardStyle = {
    minWidth: "400px",
    border: "1px solid white",
    borderRadius: "12px",
   
    textAlign: "center",
    backgroundColor: "white",
   
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    height:"65vh"
    

  };
  const nameStyle = {
    padding: "10px 0",
    fontWeight: "bold",
    fontSize: "16px",
  };
  const imgstyle = {
    height:"39vh",
    width:"100%",
   
   
  }


  return (
    <div style={{ width: "90%", margin: "auto", paddingTop: "40px" , backgroundColor:"rgba(213, 177, 177, 0.1)",height:"80vh"}}>
        <h1 style={{marginLeft:"25%",fontFamily:"initial",fontSize:"40px"}}>Find the Perfect Emma Mattress for You</h1>
        <div style={{ display: "flex", alignItems: "center" }}>
        <div style={containerStyle} ref={scrollRef}>
            {items.map((card,index)=>(
                <div key={index} style={cardStyle}>
                    <img src={card.src} style={imgstyle}/>
                   <p> <img src={card.src1} style={{width:"30%",marginRight:"70%",backgroundColor:"white"}}/></p>
                    <h1 style={nameStyle}>{card.title}</h1>
                    <p style={nameStyle}>{card.desc}</p>
                </div>
            ))}

        </div>
        </div>

    </div>
  )
}

export default CardCarousel