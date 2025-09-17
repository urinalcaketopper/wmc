import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import HomePage from './HomePage';
import ShopPage from './ShopPage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';


const SECTIONS = [
  {
    id: 'intro',
    title: 'Handmade with Heart & Yarn',
    text: 'Welcome to a world where every stitch tells a story. Our creations are lovingly handcrafted, combining traditional techniques with modern designs to bring warmth and personality into your life.',
    imageUrl: 'https://images.unsplash.com/photo-1549492423-400259a5e5a4?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'amigurumi',
    title: 'Adorable Amigurumi Friends',
    text: 'Discover our charming collection of amigurumi, the Japanese art of crocheting small, stuffed yarn creatures. Perfect for gifts, collectibles, or a whimsical companion.',
    imageUrl: 'https://images.unsplash.com/photo-1596702951353-e452174827b3?q=80&w=1964&auto=format&fit=crop',
  },
  {
    id: 'homeware',
    title: 'Cozy Comfort for Your Home',
    text: 'From intricate blankets to stylish baskets and plush pillows, our homeware collection adds a touch of handmade elegance and comfort to any room. Made with 100% natural fibers.',
    imageUrl: 'https://images.unsplash.com/photo-1519781498939-24b881622345?q=80&w=1974&auto=format&fit=crop',
  },
   {
    id: 'custom-orders',
    title: 'Custom Orders Welcome!',
    text: 'Have a unique idea? We love a challenge! Contact us to bring your custom crochet vision to life.',
    imageUrl: 'https://images.unsplash.com/photo-1596495765684-285e6a45de77?q=80&w=1974&auto=format&fit=crop'
  }
];


function App() {
  const [activeImage, setActiveImage] = useState(SECTIONS[0].imageUrl);
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
  }, [theme]);

  return (
    <main className="bg-white dark:bg-slate-900 transition-colors duration-300 min-h-screen">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <Routes>
        <Route path="/" element={<HomePage sections={SECTIONS} activeImage={activeImage} setActiveImage={setActiveImage} />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </main>
  );
}

export default App;

