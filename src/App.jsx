import React, { useState, useEffect } from 'react';
import { supabase } from './Lib/supabase';
import Login from './Components/Login';
import Dashboard from './Components/Dashboard';
import Inventory from './Components/Inventory';
import Logs from './Components/Logs';
import Analytics from './Components/Analytics';
import { LayoutDashboard, Package, FileText, BarChart2, LogOut } from 'lucide-react';

export default function App() {
    const [session, setSession] = useState(null);
    const [activeTab, setActiveTab] = useState('dashboard');

    useEffect(() => {
        // 1. Check active session on load
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        // 2. Listen for changes (login/logout)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    // If no user is logged in, show the Login screen
    if (!session) {
        return <Login />;
    }

    // --- Main App Content (Only shows if logged in) ---
    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />;
            case 'inventory': return <Inventory />;
            case 'logs': return <Logs />;
            case 'analytics': return <Analytics />;
            default: return <Dashboard />;
        }
    };

    const NavItem = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors w-full ${activeTab === id ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
        >
            <Icon size={20} />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col">
                <h1 className="text-2xl font-bold mb-10">InvManager</h1>
                <nav className="space-y-2 flex-1">
                    <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
                    <NavItem id="inventory" label="Inventory" icon={Package} />
                    <NavItem id="logs" label="Logs" icon={FileText} />
                    <NavItem id="analytics" label="Analytics" icon={BarChart2} />
                </nav>

                <button
                    onClick={() => supabase.auth.signOut()}
                    className="flex items-center space-x-2 px-4 py-2 mt-auto text-red-400 hover:bg-gray-800 rounded-md transition-colors"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </aside>

            <main className="flex-1 overflow-y-auto p-8">
                {renderContent()}
            </main>
        </div>
    );
}