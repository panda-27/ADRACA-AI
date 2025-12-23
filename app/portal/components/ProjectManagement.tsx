'use client';

import { useState } from 'react';
import { Rocket, Activity, AlertCircle, Search, Filter } from 'lucide-react';
import { projects } from '../data/mock-portal-data';

export function ProjectManagement() {
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProjects = projects.filter(project => {
        const matchesFilter = filter === 'all' || project.status === filter;
        const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6">
            {/* Header with Filters */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white">Projects</h2>
                    <p className="text-gray-400 mt-1">Manage your active integrations</p>
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    {/* Search */}
                    <div className="relative flex-1 md:flex-initial">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full md:w-64 pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none transition-all"
                        />
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex gap-2">
                        {['all', 'live', 'testing', 'offline'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === status
                                        ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-white'
                                        : 'bg-white/5 border border-white/10 text-gray-400 hover:border-white/30'
                                    }`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
                    <div key={project.id} className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                                    <StatusBadge status={project.status} />
                                </div>
                                <p className="text-sm text-gray-400">{project.description}</p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-white/10">
                            <div>
                                <p className="text-xs text-gray-500 mb-1">API Calls</p>
                                <p className="text-sm font-semibold text-white">{project.apiCalls.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Uptime</p>
                                <p className="text-sm font-semibold text-white">{project.uptime}%</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Endpoints</p>
                                <p className="text-sm font-semibold text-white">{project.endpoints}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Last deploy: {project.lastDeploy}</span>
                            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 text-neon-cyan text-sm font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all flex items-center gap-2">
                                <Rocket className="w-4 h-4" />
                                Deploy
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="glass-panel rounded-2xl p-12 text-center border border-white/10">
                    <p className="text-gray-400">No projects found matching your criteria</p>
                </div>
            )}
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        live: 'bg-green-500/20 text-green-400 border-green-500/50',
        testing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
        offline: 'bg-red-500/20 text-red-400 border-red-500/50',
    };

    const icons: Record<string, any> = {
        live: Activity,
        testing: AlertCircle,
        offline: AlertCircle,
    };

    const Icon = icons[status];

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${styles[status]}`}>
            <Icon className="w-3 h-3" />
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
}
