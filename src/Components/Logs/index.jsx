import React, { useEffect, useState } from 'react';
import { supabase } from '../../Lib/supabase'; // <--- FIXED: Capital 'L'
import { Clock } from 'lucide-react';

export default function Logs() {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        // Fetch logs safely
        supabase.from('transaction_logs').select('*').order('created_at', { ascending: false })
            .then(({ data }) => setLogs(data || []))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden animate-in fade-in duration-500">
            <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                <Clock size={18} className="text-gray-500" />
                <h3 className="font-bold text-lg text-gray-800">History</h3>
            </div>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {logs.map((log) => (
                        <tr key={log.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{log.action}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{log.item_name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.user_name}</td>
                        </tr>
                    ))}
                    {logs.length === 0 && (
                        <tr><td colSpan="3" className="px-6 py-4 text-center text-gray-400">No logs yet</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}