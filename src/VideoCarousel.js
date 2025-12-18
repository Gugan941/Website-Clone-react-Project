  
import React, { useRef } from "react";
import "./Carousel.css"; 
import video1 from "./Video1.mp4";
import video2 from "./Viedo2.mp4";
import video3 from "./Video3.mp4";
import video4 from "./Viedo4.mp4";
import video5 from "./Video5.mp4";
import video6 from "./Video6.mp4";
import video7 from "./Video7.mp4";

const VideoCarousel = () => {
  const scrollRef = useRef(null);

  const videos = [
    { name: "Shruti Haasan", src: video1 },
    { name: "R. Ashwin", src: video2 },
    { name: "Mithila Palkar", src: video3 },
    { name: "Gukesh Dommaraju", src: video4 },
    { name: "Kalidas Jayaram", src: video5 },
     { name: "Benguluru FC", src: video6 },
      { name: "Kelaea Blast FC", src: video7 },
  ];

  

  const containerStyle = {
    display: "flex",
    overflowX: "auto",
  
    gap: "20px",
    padding: "20px",
    scrollBehavior: "smooth",

  };

  const cardStyle = {
    minWidth: "250px",
    border: "1px solid #0b0101ff",
    borderRadius: "12px",
    overflow: "hidden",
    textAlign: "center",
    backgroundColor: "white",
    scrollSnapAlign: "start",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  };

  const videoStyle = {
    width: "100%",
    height: "450px",
    objectFit: "cover",
  };

  const nameStyle = {
    padding: "10px 0",
    fontWeight: "bold",
    fontSize: "16px",
  };

  

  return (
    <div style={{ width: "90%", margin: "auto", paddingTop: "10px" }}>
    

      <div style={{ display: "flex", alignItems: "center" }}>
      
        <div ref={scrollRef} style={containerStyle}  className="carouselContainer">
          {videos.map((item, index) => (
            <div key={index} style={cardStyle}>
              <video src={item.src} muted loop autoPlay style={videoStyle}></video>
              <p style={nameStyle}>{item.name}</p>
            </div>
          ))}
        </div>

       
        
      </div>
    </div>
  );
};

export default VideoCarousel;
