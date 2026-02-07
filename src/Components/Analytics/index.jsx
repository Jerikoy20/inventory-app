import React, { useEffect, useState } from 'react';
import { supabase } from '../../Lib/supabase'; // Capital 'L' to match your folder
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Analytics() {
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    async function fetchAnalytics() {
        try {
            // 1. Get all inventory items
            const { data: inventory, error } = await supabase
                .from('inventories')
                .select('category, quantity');

            if (error) throw error;

            // 2. Group and Sum by Category
            // This turns the raw data into: { "Laptops": 12, "Cables": 50 }
            const groupedData = inventory.reduce((acc, item) => {
                const category = item.category || 'Uncategorized';
                acc[category] = (acc[category] || 0) + item.quantity;
                return acc;
            }, {});

            // 3. Convert to Array for the Chart
            // Result: [{ name: "Laptops", quantity: 12 }, { name: "Cables", quantity: 50 }]
            const formattedData = Object.keys(groupedData).map(key => ({
                name: key,
                quantity: groupedData[key]
            }));

            setChartData(formattedData);
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="p-8 text-center text-gray-500">Loading charts...</div>;

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold text-gray-800">Inventory Analytics</h2>

            {/* Main Chart Card */}
            <div className="bg-white p-6 rounded-lg shadow-md h-96 border border-gray-100">
                <h3 className="text-lg font-bold mb-6 text-gray-700">Stock Distribution by Category</h3>

                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                cursor={{ fill: '#f3f4f6' }}
                            />
                            <Bar dataKey="quantity" fill="#4F46E5" radius={[4, 4, 0, 0]} barSize={50} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <p>No inventory data available yet.</p>
                        <p className="text-sm">Add items in the Inventory tab to see charts.</p>
                    </div>
                )}
            </div>
        </div>
    );
}