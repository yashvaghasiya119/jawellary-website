import React from 'react';
import { JewelleryItem } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';

interface JewelleryCardProps {
  item: JewelleryItem;
}

const JewelleryCard: React.FC<JewelleryCardProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);
  const isInCart = cartItems.some(cartItem => cartItem.id === item.id);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(item));
  };
  
  return (
    <div className="group relative overflow-hidden bg-white shadow-md rounded-lg transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <img src={item.imageUrl} alt={item.name} className="w-full h-72 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
      
      <button 
        onClick={handleAddToCart}
        aria-label={isInCart ? 'Item in cart' : 'Add to cart'}
        className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm p-2 rounded-full text-brand-dark hover:bg-brand-gold hover:text-white transition-all duration-300 scale-0 group-hover:scale-100"
      >
        {isInCart ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-red-500"><path d="M12 4.248c-3.148-5.402-12-3.825-12 2.942 0 4.661 5.571 9.427 12 15.808 6.43-6.381 12-11.147 12-15.808 0-6.792-8.875-8.306-12-2.942z"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        )}
      </button>

      <div className="p-4 bg-white">
        <p className="text-xs font-sans text-gray-500 uppercase">{item.category}</p>
        <h3 className="text-lg font-serif font-semibold text-brand-dark mt-1">{item.name}</h3>
        <p className="text-md font-sans text-brand-gold mt-2">${item.price.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default JewelleryCard;