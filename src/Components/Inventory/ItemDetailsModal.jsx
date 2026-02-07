import React, { useState } from 'react';
import { supabase } from '../../Lib/supabase';
import { X, ArrowDownCircle, ArrowUpCircle, User } from 'lucide-react';

export default function ItemDetailsModal({ item, isOpen, onClose, onUpdated }) {
    const [actionType, setActionType] = useState('checkout');
    const [quantity, setQuantity] = useState(1);
    const [userName, setUserName] = useState('');

    if (!isOpen || !item) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const adjustment = actionType === 'checkout' ? -quantity : quantity;
        const newQuantity = item.quantity + adjustment;

        if (newQuantity < 0) return alert('Not enough stock!');

        await supabase.from('inventories').update({ quantity: newQuantity }).eq('id', item.id);
        await supabase.from('logs').insert([{
            action: actionType === 'checkout' ? 'Checkout' : 'Restock',
            item_name: item.name,
            user_name: userName || 'Unknown',
            details: `Qty: ${quantity}`
        }]);

        onUpdated();
        onClose();
        setQuantity(1); setUserName('');
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
            <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-2xl relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">{item.name}</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>
                <div className="flex bg-gray-100 p-1 rounded mb-4">
                    <button onClick={() => setActionType('checkout')} className={`flex-1 py-1 rounded ${actionType === 'checkout' ? 'bg-white shadow' : ''}`}>Checkout</button>
                    <button onClick={() => setActionType('restock')} className={`flex-1 py-1 rounded ${actionType === 'restock' ? 'bg-white shadow' : ''}`}>Restock</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="number" min="1" className="w-full border p-2 rounded" value={quantity} onChange={e => setQuantity(parseInt(e.target.value))} />
                    <input type="text" className="w-full border p-2 rounded" placeholder="User Name" required value={userName} onChange={e => setUserName(e.target.value)} />
                    <button type="submit" className={`w-full text-white p-2 rounded ${actionType === 'checkout' ? 'bg-red-600' : 'bg-green-600'}`}>Confirm</button>
                </form>
            </div>
        </div>
    );
}