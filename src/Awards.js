import React, { useState } from "react";
import "./Awards.css";
import A1 from './2022.1.png';
import A2 from './2022.2.png';
import A3 from './2022.3.png';
import A4 from './2022.4.png';
import A5 from './2022.5.png';
import A6 from './2022.6.png';
import A7 from './2021.1.png';
import A8 from './2021.2.png';
import A9 from './2021.3.png';
import A10 from './2021.4.png';
import A11 from './2021.5.png';
import A12 from './2021.6.png';
import A13 from './2020.1.png';
import A14 from './2020.2.png';
import A15 from './2020.3.png';
import A16 from './2020.4.png';
import A17 from './2020.5.png';
import A18 from './2020.6.png';

const Awards = () => {
  const [selectedYear, setSelectedYear] = useState("2022");

 
  const awardsData = {
    "2022": [
      { id: 1,src:A1 },
        { id: 2,src:A2 },
          { id: 3,src:A3 },
            { id: 4,src:A4 },
              { id: 5,src:A5 },
                { id: 6,src:A6 },

                
    
    ],
    "2021": [
      { id: 1,src:A7 },
        { id: 2,src:A8 },
          { id: 3,src:A9 },
            { id: 4,src:A10 },
              { id: 5,src:A11 },
                { id: 6,src:A12 },
    
    ],
    "2020": [
      { id: 1,src:A13 },
        { id: 2,src:A14 },
          { id: 3,src:A15 },
            { id: 4,src:A16 },
              { id: 5,src:A17 },
                { id: 6,src:A18 },
    
    ],
    "2019": [
      { id: 1,src:A10 },
        { id: 2,src:A16 },
          { id: 3,src:A3 },
            { id: 4,src:A7 },
              { id: 5,src:A15 },
                { id: 6,src:A6 },
    
    ],
  };

  return (
    <div style={ {
  textalign: "center",
  padding: "2rem"
}}>
      <h2 style={{marginLeft:"20%"}}> “Exceptional, It's One of the Best Mattress in India Weve Tested in Years!”</h2>

     
      <div className="year-buttons">
        {Object.keys(awardsData).map((year) => (
          <button
            key={year}
            className={selectedYear === year ? "active" : ""}
            onClick={() => setSelectedYear(year)}
          >
            {year}
          </button>
        ))}
      </div>

     
      <div className="awards-grid">
        {awardsData[selectedYear].map((award) => (
          <div className="award-card" key={award.id}>
            <img src={award.src}/>
           
          </div>
        ))}
      </div>
    </div>
  );
};

export default Awards;
