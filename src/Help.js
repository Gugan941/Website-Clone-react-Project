import React from 'react';
import H1 from './H1.png';
import H2 from './H2.png';
import H3 from './H3.png';



const Help = () => {
  return (
   
    <div style={{height:"20vh",width:"90%",display:"flex",flexDirection:"row",justifyContent:"center",marginLeft:"4.6rem",gap:"2rem",marginTop:"3rem",borderRadius:"10px"}}>
    
    <div style={{height:"160px",width:"400px",borderRadius:"15px",display:"flex",flexDirection:"row",backgroundColor:"#e8e6e6ff"}}>
        <div><img src={H1} style={{height:"8vh",width:"100%",marginTop:"2rem",marginLeft:"1rem"}}/></div>
        <div>
            <h3 style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"25px"}}>Call Us</h3>
            <h5  style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"16px"}}>We're here to answer all things sleep</h5>
            <a href='#' style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"20px",marginBottom:"10rem",color:"orange"}}>call now</a>
            
        </div>
    </div>
    <div  style={{height:"160px",width:"400px",borderRadius:"15px",display:"flex",flexDirection:"row",backgroundColor:"#e8e6e6ff"}}>
        <div><img src={H2} style={{height:"8vh",width:"100%",marginTop:"2rem",marginLeft:"1rem"}}/></div>
        <div>
            <h3 style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"25px"}}>Chat with Us</h3>
            <h5  style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"16px"}}>Chat with us on Whatsapp</h5>
            <a href='#' style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"20px",marginBottom:"10rem",color:"orange"}}>+91 8130 790 022</a>
            
        </div>
    </div>
    <div  style={{height:"160px",width:"400px",borderRadius:"15px",display:"flex",flexDirection:"row",backgroundColor:"#e8e6e6ff"}}>
        <div><img src={H3} style={{height:"8vh",width:"100%",marginTop:"2rem",marginLeft:"1rem"}}/></div>
        <div>
            <h3 style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"25px"}}>Email Us</h3>
            <h5  style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"16px"}}>Drop us an email</h5>
            <a href='#' style={{marginLeft:"2rem",fontFamily:"initial",fontSize:"20px",marginBottom:"10rem",color:"orange"}}>Support@emma-sleep.in</a>
            
        </div>
    </div>
    </div>
   
  )
}

export default Help