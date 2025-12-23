'use client';

import { motion } from 'framer-motion';
import { Event } from '@/types';
import { Calendar, Clock, Bell, Video, Users, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface WebinarTimelineProps {
    events: Event[];
}

const eventTypeIcons = {
    demo: Video,
    webinar: MessageSquare,
    roundtable: Users,
};

const eventTypeColors = {
    demo: 'from-neon-cyan to-blue-400',
    webinar: 'from-electric-purple to-pink-500',
    roundtable: 'from-orange-400 to-red-500',
};

export function WebinarTimeline({ events }: WebinarTimelineProps) {
    const [remindedEvents, setRemindedEvents] = useState<Set<string>>(new Set());

    const handleReminder = (eventId: string) => {
        setRemindedEvents(new Set(remindedEvents).add(eventId));
        // In production, this would trigger a backend API call
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return {
            month: date.toLocaleDateString('en-US', { month: 'short' }),
            day: date.getDate(),
            year: date.getFullYear(),
        };
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="relative">
                {/* Vertical Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-cyan via-electric-purple to-transparent"></div>

                <div className="space-y-8">
                    {events.map((event, index) => {
                        const IconComponent = eventTypeIcons[event.type];
                        const colorGradient = eventTypeColors[event.type];
                        const dateInfo = formatDate(event.date);
                        const isReminded = remindedEvents.has(event.id);

                        return (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                className="relative pl-20"
                            >
                                {/* Date Badge */}
                                <div className="absolute left-0 top-0">
                                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${colorGradient} flex flex-col items-center justify-center text-white shadow-lg`}>
                                        <span className="text-xs font-semibold">{dateInfo.month}</span>
                                        <span className="text-xl font-bold">{dateInfo.day}</span>
                                    </div>
                                </div>

                                {/* Event Card */}
                                <div className="glass-panel rounded-xl p-6 border border-gray-800 hover:border-neon-cyan/50 transition-all group">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorGradient} flex items-center justify-center`}>
                                                <IconComponent className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                                    {event.type}
                                                </span>
                                                <h4 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                                                    {event.title}
                                                </h4>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 mb-4">{event.description}</p>

                                    <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            <span>{event.time}</span>
                                        </div>
                                    </div>

                                    {event.speaker && (
                                        <p className="text-sm text-gray-400 mb-4">
                                            <span className="text-gray-500">Speaker:</span> {event.speaker}
                                        </p>
                                    )}

                                    <div className="flex gap-3">
                                        <a
                                            href={event.registrationUrl}
                                            className={`flex-1 px-6 py-3 rounded-lg bg-gradient-to-r ${colorGradient} text-white font-semibold text-sm hover:shadow-lg transition-all text-center`}
                                        >
                                            Register Now
                                        </a>
                                        <button
                                            onClick={() => handleReminder(event.id)}
                                            disabled={isReminded}
                                            className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${isReminded
                                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                    : 'bg-white/5 text-gray-400 border border-gray-700 hover:border-neon-cyan/50 hover:text-neon-cyan'
                                                }`}
                                        >
                                            <Bell className={`w-4 h-4 ${isReminded ? 'fill-current' : ''}`} />
                                            {isReminded ? 'Reminder Set' : 'Remind Me'}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
