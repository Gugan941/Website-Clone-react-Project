
import './App.css';
import Header from './Header';
import Navbar from './Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Mattresses from './navcom/Mattresses';
import ProtectorPillows from './navcom/ProtectorPillows';
import Image from './Image';

import VideoCarousel from './VideoCarousel';

import ProductList from './ProductList';

import Body from './Body';
import ProductList1 from './ProductList1';
import Pt from './Pt';
import Pt1 from './Pt1';
import Awards from './Awards';
import Last from './Last';
import Review from './Review';
import Help from './Help';
import Helpcontent from './Helpcontent';
import Footer from './Footer';
import "@fortawesome/fontawesome-free/css/all.min.css";









function App() {
  return (
    <Router>
      <div>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/Mattresses" element={<Mattresses />} />
         <Route path='/ProtectorPillows' element={<ProtectorPillows/>}/>

        </Routes>
        <Image/>
       <VideoCarousel/>
       <Pt/>
       <ProductList/>
       <Body/>
       <Pt1/>
       <ProductList1/>
      <Awards/>
      <Last/>
      <Review/>
       <Helpcontent/>
      <Help/>
      <Footer/>
     
       
      </div>
    </Router>
  );
}

export default App;
