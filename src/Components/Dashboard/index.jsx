import React, { useEffect, useState } from 'react';
import { supabase } from '../../Lib/supabase'; // <--- FIXED: Capital 'L' to match your folder
import { Activity, Box, AlertTriangle, Layers } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 border border-gray-100">
        <div className={`p-3 rounded-full ${color} text-white shadow-sm`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
    </div>
);

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalItems: 0,
        lowStock: 0,
        totalQuantity: 0,
        recentLogs: []
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    async function fetchDashboardData() {
        try {
            // We use 'try/catch' so if the database isn't connected, the page won't crash
            const { data: inventory } = await supabase.from('inventories').select('*');
            const { data: logs } = await supabase.from('transaction_logs').select('*').order('created_at', { ascending: false }).limit(5);

            if (inventory) {
                setStats({
                    totalItems: inventory.length,
                    totalQuantity: inventory.reduce((sum, item) => sum + item.quantity, 0),
                    lowStock: inventory.filter(item => item.quantity <= item.min_stock_level).length,
                    recentLogs: logs || []
                });
            }
        } catch (error) {
            console.error('Data load error:', error);
        }
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Unique Items" value={stats.totalItems} icon={Box} color="bg-blue-600" />
                <StatCard title="Total Stock Volume" value={stats.totalQuantity} icon={Layers} color="bg-indigo-600" />
                <StatCard title="Low Stock Alerts" value={stats.lowStock} icon={AlertTriangle} color={stats.lowStock > 0 ? "bg-red-500" : "bg-green-500"} />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                    <Activity size={20} className="text-gray-400" /> Recent Activity
                </h3>
                <div className="space-y-4">
                    {stats.recentLogs.length === 0 ? (
                        <p className="text-gray-400 italic">No activity recorded yet.</p>
                    ) : (
                        stats.recentLogs.map((log) => (
                            <div key={log.id} className="flex justify-between border-b pb-3 last:border-0 last:pb-0">
                                <p className="text-sm font-medium text-gray-700">{log.action}: {log.item_name}</p>
                                <span className="text-xs text-gray-400 font-mono">{new Date(log.created_at).toLocaleDateString()}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}