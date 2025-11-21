
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import JewelleryCard from '../components/JewelleryCard';

const HomePage: React.FC = () => {
  const featuredItems = useAppSelector(state => state.jewellery.items.slice(0, 4));

  return (
    <div className="bg-brand-light">
      {/* Hero Section */}
      <section className="h-[70vh] bg-cover bg-center flex items-center" style={{ backgroundImage: `url('https://picsum.photos/seed/hero/1920/1080')` }}>
        <div className="container mx-auto px-6 text-center">
          <div className="bg-black/30 p-8 rounded-lg inline-block">
            <h1 className="text-4xl md:text-6xl font-serif text-white font-bold leading-tight">Timeless Elegance, Redefined</h1>
            <p className="text-lg md:text-xl text-white mt-4 font-sans">Discover artistry in every piece.</p>
            <Link to="/jewellery" className="mt-8 inline-block bg-brand-gold text-brand-dark font-bold py-3 px-8 rounded-md hover:bg-white transition-colors duration-300">
              Explore Collection
            </Link>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif text-center font-bold text-brand-dark mb-10">Featured Pieces</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map(item => (
              <JewelleryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
       <section className="bg-white py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
                <img src="https://picsum.photos/seed/craft/800/600" alt="Craftsmanship" className="rounded-lg shadow-xl"/>
            </div>
            <div className="md:w-1/2 text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">Our Commitment to Craft</h3>
                <p className="font-sans text-gray-600 mt-4 leading-relaxed">
                    At Aura, each piece of jewellery is more than an accessory—it's a work of art. Our master craftsmen pour their heart and soul into creating timeless designs, using only ethically sourced materials and precious stones. We believe in beauty that lasts, a legacy to be cherished for generations.
                </p>
                <Link to="/about" className="mt-6 inline-block text-brand-gold font-bold hover:underline">
                    Learn More About Us
                </Link>
            </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
