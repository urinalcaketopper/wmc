import { useState, useEffect } from 'react';
import ScrollingContent from './ScrollingContent';
import ImageDisplay from './ImageDisplay';
import './index.css';
import ThemeSwitcher from './ThemeSwitcher';
import Footer from './Footer';
import Navbar from './Navbar';

const contentSections = [
    {
        id: 'intro',
        title: 'Handmade with Heart & Yarn 🧶',
        description: 'Welcome to a world where every stitch tells a story. Our creations are lovingly handcrafted, combining traditional techniques with modern designs to bring warmth and personality into your life.',
        imageUrl: 'https://picsum.photos/id/221/720/'
    },
    {
        id: 'amigurumi',
        title: 'Adorable Amigurumi Friends 👋',
        description: 'Discover our charming collection of amigurumi, the Japanese art of crocheting small, stuffed yarn creatures. Perfect for gifts, collectibles, or a whimsical companion.',
        imageUrl: 'https://picsum.photos/id/222/720/'
    },
    {
        id: 'homeware',
        title: 'Cozy Comfort for Your Home 🏠',
        description: 'From intricate blankets to stylish baskets and plush pillows, our homeware collection adds a touch of handmade elegance and comfort to any room. Made with 100% natural fibers.',
        imageUrl: 'https://picsum.photos/id/229/720/'
    },
    {
        id: 'custom',
        title: 'Your Vision, Brought to Life 💝',
        description: "Have a unique idea? We specialize in custom orders. Whether it's a specific color palette, a beloved character, or a one-of-a-kind garment, we can't wait to collaborate with you.",
        imageUrl: 'https://picsum.photos/id/220/720/'
    }
];


function App() {
  const [activeImage, setActiveImage] = useState(contentSections[0].imageUrl);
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
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <ScrollingContent sections={contentSections} setActiveImage={setActiveImage} />
          <ImageDisplay sections={contentSections} activeImage={activeImage} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;