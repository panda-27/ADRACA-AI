'use client';

import { BookOpen, Code2, Download, Video, ExternalLink, Play } from 'lucide-react';
import { resourceLinks, videoTutorials } from '../data/mock-portal-data';

export function ResourceCenter() {
    return (
        <div className="space-y-6">
            {/* Documentation Links */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Documentation & Guides</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {resourceLinks.map((resource) => {
                        const Icon = getIcon(resource.icon);
                        return (
                            <a
                                key={resource.id}
                                href={resource.url}
                                className="glass-panel rounded-xl p-6 border border-white/10 hover:border-neon-cyan/50 transition-all group"
                            >
                                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getGradient(resource.category)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h4 className="text-white font-semibold mb-2 group-hover:text-neon-cyan transition-colors">{resource.title}</h4>
                                <p className="text-sm text-gray-400 mb-3">{resource.description}</p>
                                <div className="flex items-center gap-2 text-xs text-neon-cyan">
                                    <span>{resource.category}</span>
                                    <ExternalLink className="w-3 h-3" />
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>

            {/* Video Tutorials */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Video Tutorials</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {videoTutorials.map((video) => (
                        <div key={video.id} className="glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all group">
                            <div className="relative aspect-video bg-gradient-to-br from-neon-cyan/20 to-electric-purple/20 flex items-center justify-center">
                                <button className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="w-8 h-8 text-white ml-1" />
                                </button>
                                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 rounded text-xs text-white">{video.duration}</span>
                            </div>
                            <div className="p-4">
                                <h4 className="text-white font-medium mb-2">{video.title}</h4>
                                <p className="text-xs text-gray-500">{video.views} views</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Support Section */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Need Help?</h3>
                <p className="text-gray-400 mb-6">Our support team is here 24/7 to assist you.</p>
                <div className="flex gap-4">
                    <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-neon-cyan font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all">
                        Open Support Ticket
                    </button>
                    <button className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all">
                        Live Chat
                    </button>
                </div>
            </div>
        </div>
    );
}

function getIcon(iconName: string) {
    const icons: Record<string, any> = {
        BookOpen,
        Code2,
        Download,
        Video,
        Lightbulb: BookOpen,
        Puzzle: Code2,
        Shield: BookOpen,
    };
    return icons[iconName] || BookOpen;
}

function getGradient(category: string) {
    const gradients: Record<string, string> = {
        Guides: 'from-neon-cyan to-blue-500',
        Documentation: 'from-purple-500 to-pink-500',
        Downloads: 'from-green-500 to-emerald-500',
    };
    return gradients[category] || 'from-gray-600 to-gray-800';
}
