// App.js
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PageShirtdetail from './pages/PageShirtdetail';
import PageShirt from './pages/PageShirt';
import PageTraditional from './pages/PageTraditional';
import PageAllShirts from './pages/PageAllShirts';
import PageServices from './pages/PageServices';
import PageContact from './pages/PageContact'; // Add this import

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shirt/:id' element={<PageShirtdetail />} />
          <Route path='/street-wear' element={<PageShirt />} />
          <Route path='/traditional' element={<PageTraditional />} />
          <Route path='/shirts' element={<PageAllShirts />} />
          <Route path='/services' element={<PageServices />} />
          <Route path='/contact' element={<PageContact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;