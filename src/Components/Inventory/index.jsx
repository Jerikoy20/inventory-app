import React, { useEffect, useState } from 'react';
import { supabase } from '../../Lib/supabase';
import { Plus, Search } from 'lucide-react';
import AddItemModal from './AddItemModal';
import ItemDetailsModal from './ItemDetailsModal';

export default function Inventory() {
    const [items, setItems] = useState([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => { fetchInventory(); }, []);

    async function fetchInventory() {
        const { data } = await supabase.from('inventories').select('*').order('created_at', { ascending: false });
        setItems(data || []);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Inventory</h2>
                <button onClick={() => setIsAddModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded flex gap-2">
                    <Plus size={18} /> Add Item
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {items.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded shadow border border-gray-100">
                        <div className="flex justify-between">
                            <h3 className="font-bold">{item.name}</h3>
                            <div className={`w-3 h-3 rounded-full ${item.quantity > item.min_stock_level ? 'bg-green-500' : 'bg-red-500'}`} />
                        </div>
                        <p className="text-gray-500 text-sm">{item.category}</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-2xl font-bold">{item.quantity}</span>
                            <button onClick={() => setSelectedItem(item)} className="text-blue-600 text-sm font-medium">Manage Stock</button>
                        </div>
                    </div>
                ))}
            </div>
            <AddItemModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdded={fetchInventory} />
            <ItemDetailsModal item={selectedItem} isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} onUpdated={fetchInventory} />
        </div>
    );
}