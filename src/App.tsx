import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Packages from './sections/Packages';
import GalleryAndBlog from './sections/GalleryAndBlog';
import AboutAndFooter from './sections/AboutAndFooter';

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const handleSearch = (keyword: string, category: string) => {
    setSearchKeyword(keyword);
    setSelectedCategory(category);
  };

  const handleReset = () => {
    setSearchKeyword('');
    setSelectedCategory('Semua');
  };

  return (
    <div className="min-h-screen text-slate-900">
      <Navbar />
      <main>
        <Hero onSearch={handleSearch} />
        <Packages searchKeyword={searchKeyword} selectedCategory={selectedCategory} onResetFilter={handleReset} />
        <GalleryAndBlog />
        <AboutAndFooter />
      </main>
    </div>
  );
}
