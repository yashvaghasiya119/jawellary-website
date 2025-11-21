import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setUserRole } from '../store/userSlice';
import { UserRole } from '../types';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentRole = useAppSelector((state) => state.user.role);
  const cartItemCount = useAppSelector((state) => 
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setUserRole(e.target.value as UserRole));
  };

  return (
    <header className="sticky top-0 bg-brand-light/80 backdrop-blur-md z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-3xl font-serif font-bold text-brand-dark hover:text-brand-gold transition-colors">
          Aura
        </NavLink>
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `font-sans text-brand-dark hover:text-brand-gold transition-colors ${
                  isActive ? 'border-b-2 border-brand-gold' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center space-x-4">
          <div>
            <label htmlFor="role-switcher" className="sr-only">View as:</label>
            <select
              id="role-switcher"
              value={currentRole}
              onChange={handleRoleChange}
              className="bg-transparent border border-gray-300 rounded-md py-1 px-2 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-brand-gold"
            >
              <option value={UserRole.USER}>User</option>
              <option value={UserRole.ADMIN}>Admin</option>
            </select>
          </div>
          <NavLink to="/cart" className="relative text-brand-dark hover:text-brand-gold transition-colors" aria-label={`My Cart, ${cartItemCount} items`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex items-center justify-center bg-brand-gold text-brand-dark text-xs font-bold rounded-full h-5 w-5">
                {cartItemCount}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;