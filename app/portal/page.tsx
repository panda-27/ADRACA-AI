'use client';

import { useState } from 'react';
import { LayoutDashboard, FolderKanban, Plug, BookOpen, CreditCard, Settings } from 'lucide-react';
import { DashboardOverview } from './components/DashboardOverview';
import { ProjectManagement } from './components/ProjectManagement';
import { APIIntegrationHub } from './components/APIIntegrationHub';
import { ResourceCenter } from './components/ResourceCenter';
import { BillingUsage } from './components/BillingUsage';
import { SettingsProfile } from './components/SettingsProfile';

const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, component: DashboardOverview },
    { id: 'projects', label: 'Projects', icon: FolderKanban, component: ProjectManagement },
    { id: 'api', label: 'API Hub', icon: Plug, component: APIIntegrationHub },
    { id: 'resources', label: 'Resources', icon: BookOpen, component: ResourceCenter },
    { id: 'billing', label: 'Billing', icon: CreditCard, component: BillingUsage },
    { id: 'settings', label: 'Settings', icon: Settings, component: SettingsProfile },
];

export default function Portal() {
    const [activeTab, setActiveTab] = useState('dashboard');

    const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || DashboardOverview;

    return (
        <div className="min-h-screen bg-obsidian pt-20 px-4 pb-12">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                        Client Portal
                    </h1>
                    <p className="text-gray-400">Manage your ADRACA integrations and resources</p>
                </div>

                {/* Tab Navigation */}
                <div className="glass-panel rounded-2xl p-2 mb-8 border border-white/10">
                    <div className="flex flex-wrap gap-2">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${isActive
                                            ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border-2 border-neon-cyan text-white shadow-lg shadow-neon-cyan/20'
                                            : 'bg-white/5 border-2 border-transparent text-gray-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${isActive ? 'text-neon-cyan' : ''}`} />
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Active Tab Content */}
                <div className="animate-fade-in">
                    <ActiveComponent />
                </div>
            </div>
        </div>
    );
}
