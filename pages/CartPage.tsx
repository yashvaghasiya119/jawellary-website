import React from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { removeFromCart, incrementQuantity, decrementQuantity } from '../store/cartSlice';
import { Link } from 'react-router-dom';

const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: cartItems } = useAppSelector(state => state.cart);

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-serif text-brand-dark mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added any treasures to your cart yet.</p>
        <Link to="/jewellery" className="bg-brand-dark text-white font-bold py-3 px-8 rounded-md hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">
          Explore Our Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-light min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-serif text-center font-bold text-brand-dark mb-12">My Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b pb-6 last:border-b-0">
                  <div className="flex items-center mb-4 sm:mb-0">
                    <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md mr-6" />
                    <div>
                      <h2 className="text-lg font-serif font-semibold text-brand-dark">{item.name}</h2>
                      <p className="text-gray-500 text-sm">{item.category}</p>
                      <p className="text-brand-gold font-bold mt-1">${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex items-center border rounded-md">
                      <button onClick={() => dispatch(decrementQuantity(item.id))} className="px-3 py-1 text-lg font-bold hover:bg-gray-100 rounded-l-md">-</button>
                      <span className="px-4 py-1 border-l border-r">{item.quantity}</span>
                      <button onClick={() => dispatch(incrementQuantity(item.id))} className="px-3 py-1 text-lg font-bold hover:bg-gray-100 rounded-r-md">+</button>
                    </div>
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="ml-6 text-gray-400 hover:text-red-500 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-serif font-bold text-brand-dark border-b pb-4 mb-4">Order Summary</h2>
              <div className="flex justify-between font-sans text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-sans text-gray-600 mb-4">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-serif text-brand-dark font-bold text-xl border-t pt-4">
                <span>Total</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <button className="w-full mt-6 bg-brand-dark text-white font-bold py-3 px-8 rounded-md hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
