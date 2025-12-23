'use client';

import { useState } from 'react';
import { User, Mail, Building, Shield, Bell, Users, Save } from 'lucide-react';
import { userProfile, teamMembers, notificationSettings } from '../data/mock-portal-data';

export function SettingsProfile() {
    const [notifications, setNotifications] = useState(notificationSettings);

    const toggleNotification = (key: keyof typeof notificationSettings) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="space-y-6">
            {/* Profile Information */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-6">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                        <input
                            type="text"
                            defaultValue={userProfile.name}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Email</label>
                        <input
                            type="email"
                            defaultValue={userProfile.email}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Company</label>
                        <input
                            type="text"
                            defaultValue={userProfile.company}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Role</label>
                        <input
                            type="text"
                            defaultValue={userProfile.role}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-all"
                        />
                    </div>
                </div>
                <button className="mt-6 px-6 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-neon-cyan font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                </button>
            </div>

            {/* Team Members */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-white">Team Members</h3>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan text-neon-cyan text-sm font-medium hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all">
                        Invite Member
                    </button>
                </div>
                <div className="space-y-3">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center text-white font-semibold">
                                    {member.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-white font-medium">{member.name}</p>
                                    <p className="text-sm text-gray-400">{member.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${member.status === 'active'
                                        ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                                    }`}>
                                    {member.status}
                                </span>
                                <span className="text-sm text-gray-500">{member.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Notification Settings */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
                <div className="space-y-4">
                    {Object.entries(notifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                            <span className="text-gray-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <button
                                onClick={() => toggleNotification(key as keyof typeof notificationSettings)}
                                className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-neon-cyan' : 'bg-gray-600'
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'
                                        }`}
                                />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Security */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-6">Security</h3>
                <div className="space-y-4">
                    <button className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-left hover:bg-white/10 transition-all flex items-center justify-between">
                        <span>Change Password</span>
                        <Shield className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-left hover:bg-white/10 transition-all flex items-center justify-between">
                        <span>Enable Two-Factor Authentication</span>
                        <Shield className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-left hover:bg-white/10 transition-all flex items-center justify-between">
                        <span>View Active Sessions</span>
                        <Shield className="w-4 h-4 text-gray-400" />
                    </button>
                </div>
            </div>
        </div>
    );
}
