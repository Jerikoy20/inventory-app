import React, { useState } from 'react';
import { supabase } from '../../Lib/supabase';
import { X } from 'lucide-react';

export default function AddItemModal({ isOpen, onClose, onAdded }) {
    const [formData, setFormData] = useState({
        name: '', category: 'Peripherals', quantity: 0, min_stock_level: 5
    });

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        await supabase.from('inventories').insert([formData]);
        onAdded();
        onClose();
        setFormData({ name: '', category: 'Peripherals', quantity: 0, min_stock_level: 5 });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
            <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-2xl relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Add New Equipment</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input className="w-full border p-2 rounded" placeholder="Item Name" required
                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    <select className="w-full border p-2 rounded"
                        value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                        <option value="Laptops">Laptops</option><option value="Monitors">Monitors</option>
                        <option value="Peripherals">Peripherals</option><option value="Cables">Cables</option>
                    </select>
                    <div className="flex gap-4">
                        <input type="number" className="w-full border p-2 rounded" placeholder="Qty" required
                            value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })} />
                        <input type="number" className="w-full border p-2 rounded" placeholder="Min Stock" required
                            value={formData.min_stock_level} onChange={e => setFormData({ ...formData, min_stock_level: parseInt(e.target.value) })} />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Add Item</button>
                </form>
            </div>
        </div>
    );
}