
import React, { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { addJewellery } from '../store/jewellerySlice';
import { JewelleryItem } from '../types';

const AdminPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets'>('Rings');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !imageFile || !imagePreview) {
      alert('Please fill all fields and upload an image.');
      return;
    }

    const newItem: JewelleryItem = {
      id: new Date().toISOString(),
      name,
      description,
      price: parseFloat(price),
      category,
      imageUrl: imagePreview, // Simulating Cloudinary URL with a base64 string
    };

    dispatch(addJewellery(newItem));

    // Reset form
    setName('');
    setDescription('');
    setPrice('');
    setCategory('Rings');
    setImagePreview(null);
    setImageFile(null);
    const fileInput = document.getElementById('image-upload') as HTMLInputElement;
    if(fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-gray-100 p-6 md:p-8 rounded-lg mb-12 border border-brand-gold/50">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark mb-6">Admin Panel: Add New Jewellery</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm p-2" required />
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm p-2" required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full border-gray-300 rounded-md shadow-sm p-2" required></textarea>
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full border-gray-300 rounded-md shadow-sm p-2">
            <option>Rings</option>
            <option>Necklaces</option>
            <option>Earrings</option>
            <option>Bracelets</option>
          </select>
        </div>
        <div className="md:col-span-1 flex items-end">
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input id="image-upload" type="file" onChange={handleImageChange} accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-gold/20 file:text-brand-gold hover:file:bg-brand-gold/30" required />
          </div>
        </div>
        {imagePreview && (
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-gray-700 mb-2">Image Preview:</p>
            <img src={imagePreview} alt="Preview" className="h-40 w-40 object-cover rounded-md shadow-md" />
          </div>
        )}
        <div className="md:col-span-2">
          <button type="submit" className="w-full md:w-auto bg-brand-dark text-white font-bold py-3 px-8 rounded-md hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">Add Item</button>
        </div>
      </form>
    </div>
  );
};

export default AdminPanel;
