
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">The Story of Aura</h1>
          <p className="font-sans text-gray-600 mt-4 max-w-3xl mx-auto">
            Founded on a passion for timeless beauty and exceptional craftsmanship, Aura Jewels began as a small workshop dedicated to creating unique, personal treasures. Today, we continue that tradition on a grander scale, but our core values remain unchanged.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 mt-16">
          <div className="md:w-1/2">
            <img src="https://picsum.photos/seed/about1/800/600" alt="Our Workshop" className="rounded-lg shadow-xl w-full"/>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-serif font-bold text-brand-dark">Our Philosophy</h2>
            <p className="font-sans text-gray-600 mt-4 leading-relaxed">
              We believe that jewellery is a form of self-expression. It’s an intimate art that adorns the body and captures moments, memories, and emotions. Our mission is to create pieces that not only look beautiful but also resonate with the wearer's soul. We are committed to ethical sourcing, sustainable practices, and creating a positive impact in the communities we work with.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-12 mt-16">
          <div className="md:w-1/2">
            <img src="https://picsum.photos/seed/about2/800/600" alt="Our Artisan" className="rounded-lg shadow-xl w-full"/>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-serif font-bold text-brand-dark">Meet Our Artisans</h2>
            <p className="font-sans text-gray-600 mt-4 leading-relaxed">
              The heart of Aura Jewels lies in the hands of our skilled artisans. With decades of combined experience, they transform raw materials into breathtaking works of art. Each gemstone is hand-selected, each setting meticulously crafted, ensuring that every piece that leaves our workshop meets the highest standards of quality and beauty.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
