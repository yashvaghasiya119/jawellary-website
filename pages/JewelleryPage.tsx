import React, { useState, useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import JewelleryCard from '../components/JewelleryCard';
import { UserRole } from '../types';
import AdminPanel from '../components/AdminPanel';

const JewelleryPage: React.FC = () => {
  const { items: allItems } = useAppSelector(state => state.jewellery);
  const userRole = useAppSelector(state => state.user.role);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fix: Explicitly type `categories` as `string[]` to fix type inference issues.
  const categories: string[] = useMemo(() => ['All', ...new Set(allItems.map(item => item.category))], [allItems]);
  
  const maxPossiblePrice = useMemo(() => {
    if (allItems.length === 0) return 10000;
    return Math.ceil(Math.max(...allItems.map(item => item.price)) / 100) * 100;
  }, [allItems]);

  const [price, setPrice] = useState(maxPossiblePrice);

  const filteredItems = useMemo(() => {
    return allItems
      .filter(item => {
        return selectedCategory === 'All' || item.category === selectedCategory;
      })
      .filter(item => {
        return item.name.toLowerCase().includes(searchTerm.toLowerCase());
      })
      .filter(item => {
        return item.price <= price;
      });
  }, [allItems, searchTerm, selectedCategory, price]);

  return (
    <div className="bg-brand-light min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-serif text-center font-bold text-brand-dark mb-4">Our Collection</h1>
        <p className="text-center font-sans text-gray-600 mb-12 max-w-2xl mx-auto">
          Browse our curated selection of fine jewellery, where classic design meets contemporary elegance. Each piece is crafted to perfection, waiting to tell its own story.
        </p>
        
        {userRole === UserRole.ADMIN && <AdminPanel />}

        {/* Filters Section */}
        <div className="mb-12 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
            {/* Search Input */}
            <div className="lg:col-span-1">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search by Name</label>
              <input 
                type="text" 
                id="search"
                placeholder="e.g., Diamond Ring"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full border-gray-300 rounded-md shadow-sm p-2 transition-colors duration-300 focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold focus:outline-none placeholder-gray-400"
                aria-label="Search by item name"
              />
            </div>

            {/* Price Slider */}
            <div className="lg:col-span-2">
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Max Price: <span className="font-bold text-brand-dark">${price.toLocaleString()}</span></label>
              <input
                type="range"
                id="price"
                min="0"
                max={maxPossiblePrice}
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                aria-label={`Filter by price, currently set to a maximum of ${price} dollars`}
              />
            </div>
            
            {/* Category Buttons */}
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                    <button 
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ease-in-out transform hover:scale-105 ${
                            selectedCategory === category 
                                ? 'bg-brand-dark text-white shadow-sm' 
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                        aria-pressed={selectedCategory === category}
                    >
                        {category}
                    </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map(item => (
              <JewelleryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-serif text-brand-dark">No Jewellery Found</h3>
            <p className="text-gray-600 mt-2">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JewelleryPage;