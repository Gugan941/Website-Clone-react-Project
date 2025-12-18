import React from 'react';
import Lastvideo from './Lastvideo.mp4';

const Last = () => {
  return (
    <div style={{display:"flex",justifyContent:"center"}}>
        <video 
        src={Lastvideo} 
     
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

export default Last