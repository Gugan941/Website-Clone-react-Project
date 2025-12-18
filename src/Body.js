import React from 'react';


const Body = () => {
  return (
    <div style={{display:"flex",justifyContent:"center"}}>
        <video 
        src={"https://www.emma-sleep.in/cdn/shop/videos/c/vp/19ed795a0e004178b5a99c62d9606969/19ed795a0e004178b5a99c62d9606969.SD-480p-0.9Mbps-33190097.mp4?v=0"} 
     
        autoPlay 
        loop 
        muted 
        controls
       style={{width:"90%",}}
      >
      </video>
    </div>
  )
}

export default Body