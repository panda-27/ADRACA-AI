"use client";

import { useState, useEffect, useRef } from "react";
import {
    Search, Menu, X, Home, Heart, ShoppingCart, Factory, Truck,
    DollarSign, Radio, Package, GraduationCap, Film, Zap,
    Building2, Shield, Plane, Brain, Scale, ChevronDown,
    Code2, BookOpen, Wrench, TestTube, Activity, Users,
    FileText, Video, Calendar, MessageSquare, Sun, Moon, XCircle
} from "lucide-react";
import { CommandPalette } from "./CommandPalette";
import { useRouter, usePathname } from "next/navigation";

export function Navbar() {
    const [commandOpen, setCommandOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
    const [showHomeTooltip, setShowHomeTooltip] = useState(false);
    const [navbarVisible, setNavbarVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [searchQuery, setSearchQuery] = useState('');
    const [showAutocomplete, setShowAutocomplete] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const searchRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    const navLinks = [
        { label: "Solutions", href: "#solutions" },
        { label: "Platform", href: "#platform" },
        { label: "Insights", href: "/insights" },
        { label: "Company", href: "#company" },
        { label: "Resources", href: "#resources" },
    ];

    const isHomePage = pathname === '/';

    const handleHomeClick = () => {
        if (isHomePage) {
            // Smooth scroll to top if already on home page
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Navigate to home page
            router.push('/');
        }
    };

    // Theme toggle function
    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('light', newTheme === 'light');
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    // Initialize theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        const preferredTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        setTheme(preferredTheme);
        document.documentElement.classList.add(preferredTheme);
    }, []);

    // Scroll detection for auto-hide navbar
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                // Always show navbar at top
                setNavbarVisible(true);
            } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down - hide navbar
                setNavbarVisible(false);
            } else if (currentScrollY < lastScrollY) {
                // Scrolling up - show navbar
                setNavbarVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    const solutionCategories = [
        { slug: "healthcare", label: "Healthcare & Life Sciences", icon: Heart, color: "from-red-500/20 to-pink-500/20", hoverColor: "from-red-500/10 to-pink-500/10", iconColor: "text-red-400" },
        { slug: "retail", label: "Retail & E-commerce", icon: ShoppingCart, color: "from-blue-500/20 to-cyan-500/20", hoverColor: "from-blue-500/10 to-cyan-500/10", iconColor: "text-blue-400" },
        { slug: "manufacturing", label: "Manufacturing", icon: Factory, color: "from-orange-500/20 to-amber-500/20", hoverColor: "from-orange-500/10 to-amber-500/10", iconColor: "text-orange-400" },
        { slug: "supply-chain", label: "Supply Chain & Logistics", icon: Truck, color: "from-green-500/20 to-emerald-500/20", hoverColor: "from-green-500/10 to-emerald-500/10", iconColor: "text-green-400" },
        { slug: "financial", label: "Financial Services", icon: DollarSign, color: "from-yellow-500/20 to-amber-500/20", hoverColor: "from-yellow-500/10 to-amber-500/10", iconColor: "text-yellow-400" },
        { slug: "telecom", label: "Telecom", icon: Radio, color: "from-purple-500/20 to-violet-500/20", hoverColor: "from-purple-500/10 to-violet-500/10", iconColor: "text-purple-400" },
        { slug: "consumer-goods", label: "Consumer Goods", icon: Package, color: "from-pink-500/20 to-rose-500/20", hoverColor: "from-pink-500/10 to-rose-500/10", iconColor: "text-pink-400" },
        { slug: "education", label: "Education", icon: GraduationCap, color: "from-indigo-500/20 to-blue-500/20", hoverColor: "from-indigo-500/10 to-blue-500/10", iconColor: "text-indigo-400" },
        { slug: "media", label: "Media & Entertainment", icon: Film, color: "from-fuchsia-500/20 to-purple-500/20", hoverColor: "from-fuchsia-500/10 to-purple-500/10", iconColor: "text-fuchsia-400" },
        { slug: "energy", label: "Energy & Utilities", icon: Zap, color: "from-yellow-500/20 to-orange-500/20", hoverColor: "from-yellow-500/10 to-orange-500/10", iconColor: "text-yellow-400" },
        { slug: "real-estate", label: "Real Estate & Construction", icon: Building2, color: "from-slate-500/20 to-gray-500/20", hoverColor: "from-slate-500/10 to-gray-500/10", iconColor: "text-slate-400" },
        { slug: "government", label: "Government & Defense", icon: Shield, color: "from-blue-600/20 to-indigo-600/20", hoverColor: "from-blue-600/10 to-indigo-600/10", iconColor: "text-blue-500" },
        { slug: "transportation", label: "Transportation", icon: Plane, color: "from-sky-500/20 to-cyan-500/20", hoverColor: "from-sky-500/10 to-cyan-500/10", iconColor: "text-sky-400" },
        { slug: "responsible-ai", label: "Responsible AI", icon: Brain, color: "from-neon-cyan/20 to-electric-purple/20", hoverColor: "from-neon-cyan/10 to-electric-purple/10", iconColor: "text-neon-cyan" },
        { slug: "legal", label: "Legal", icon: Scale, color: "from-amber-600/20 to-orange-600/20", hoverColor: "from-amber-600/10 to-orange-600/10", iconColor: "text-amber-500" },
    ];


    const platformItems = [
        { label: "API Documentation", description: "Complete API reference", icon: Code2, color: "from-neon-cyan/20 to-blue-500/20", hoverColor: "from-neon-cyan/10 to-blue-500/10", iconColor: "text-neon-cyan", href: "/platform/api-docs" },
        { label: "SDKs & Libraries", description: "Client libraries", icon: BookOpen, color: "from-purple-500/20 to-pink-500/20", hoverColor: "from-purple-500/10 to-pink-500/10", iconColor: "text-purple-400", href: "/platform/sdks" },
        { label: "Developer Tools", description: "Testing & debugging", icon: Wrench, color: "from-orange-500/20 to-red-500/20", hoverColor: "from-orange-500/10 to-red-500/10", iconColor: "text-orange-400", href: "/platform/dev-tools" },
        { label: "Sandbox Environment", description: "Try before you buy", icon: TestTube, color: "from-green-500/20 to-emerald-500/20", hoverColor: "from-green-500/10 to-emerald-500/10", iconColor: "text-green-400", href: "/platform/sandbox" },
        { label: "System Status", description: "Real-time monitoring", icon: Activity, color: "from-blue-500/20 to-cyan-500/20", hoverColor: "from-blue-500/10 to-cyan-500/10", iconColor: "text-blue-400", href: "/platform/status" },
        { label: "Integration Guides", description: "Step-by-step tutorials", icon: Users, color: "from-indigo-500/20 to-violet-500/20", hoverColor: "from-indigo-500/10 to-violet-500/10", iconColor: "text-indigo-400", href: "/platform/guides" },
    ];


    const resourcesItems = [
        { label: "Blog & Articles", description: "Latest insights", icon: FileText, color: "from-blue-500/20 to-cyan-500/20", hoverColor: "from-blue-500/10 to-cyan-500/10", iconColor: "text-blue-400", href: "/resources/blog" },
        { label: "Case Studies", description: "Success stories", icon: Users, color: "from-green-500/20 to-emerald-500/20", hoverColor: "from-green-500/10 to-emerald-500/10", iconColor: "text-green-400", href: "/resources/case-studies" },
        { label: "Whitepapers", description: "In-depth research", icon: BookOpen, color: "from-purple-500/20 to-violet-500/20", hoverColor: "from-purple-500/10 to-violet-500/10", iconColor: "text-purple-400", href: "/resources/whitepapers" },
        { label: "Video Library", description: "Tutorial videos", icon: Video, color: "from-red-500/20 to-pink-500/20", hoverColor: "from-red-500/10 to-pink-500/10", iconColor: "text-red-400", href: "/resources/videos" },
        { label: "Webinars & Events", description: "Upcoming sessions", icon: Calendar, color: "from-orange-500/20 to-amber-500/20", hoverColor: "from-orange-500/10 to-amber-500/10", iconColor: "text-orange-400", href: "/resources/events" },
        { label: "Community", description: "Developer forums", icon: MessageSquare, color: "from-neon-cyan/20 to-electric-purple/20", hoverColor: "from-neon-cyan/10 to-electric-purple/10", iconColor: "text-neon-cyan", href: "/resources/community" },
    ];

    // Searchable items for autocomplete
    const searchableItems = [
        // Navigation items
        { label: "Insights", category: "Navigation", icon: Activity, iconColor: "text-neon-cyan", href: "/insights" },
        { label: "Company", category: "Navigation", icon: Building2, iconColor: "text-electric-purple", href: "#company" },

        // Industry Solutions
        ...solutionCategories.map(solution => ({
            label: solution.label,
            category: "Solutions",
            icon: solution.icon,
            iconColor: solution.iconColor,
            href: `/solutions/${solution.slug}`
        })),

        // Platform items
        ...platformItems.map(item => ({
            label: item.label,
            category: "Platform",
            icon: item.icon,
            iconColor: item.iconColor,
            href: item.href
        })),

        // Resources
        ...resourcesItems.map(item => ({
            label: item.label,
            category: "Resources",
            icon: item.icon,
            iconColor: item.iconColor,
            href: item.href
        })),

        // Dashboard features
        { label: "ROI Calculator", category: "Dashboard", icon: Activity, iconColor: "text-neon-cyan", href: "/#roi-calculator" },
        { label: "Live Labs", category: "Dashboard", icon: Code2, iconColor: "text-electric-purple", href: "/#live-labs" },
        { label: "Global Presence", category: "Dashboard", icon: Plane, iconColor: "text-electric-purple", href: "/#global-presence" },
    ];

    // Filter search results
    const filteredResults = searchQuery.trim()
        ? searchableItems.filter(item =>
            item.label.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5)
        : [];

    // Handle search input change
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        setShowAutocomplete(value.trim().length > 0);
        setSelectedIndex(0);
    };

    // Handle search clear
    const handleSearchClear = () => {
        setSearchQuery('');
        setShowAutocomplete(false);
        setSelectedIndex(0);
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!showAutocomplete || filteredResults.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % filteredResults.length);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
                break;
            case 'Enter':
                e.preventDefault();
                if (filteredResults[selectedIndex]) {
                    router.push(filteredResults[selectedIndex].href);
                    handleSearchClear();
                }
                break;
            case 'Escape':
                e.preventDefault();
                handleSearchClear();
                break;
        }
    };

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowAutocomplete(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);


    return (
        <>
            <nav className={`sticky top-0 z-40 glass-panel border-b border-white/10 transition-transform duration-300 ${navbarVisible ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center">
                            <a href="/" className="text-2xl font-bold bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                                ADRACA
                            </a>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {/* Home Button */}
                            <div className="relative">
                                <button
                                    onClick={handleHomeClick}
                                    onMouseEnter={() => setShowHomeTooltip(true)}
                                    onMouseLeave={() => setShowHomeTooltip(false)}
                                    className={`group relative p-2 rounded-lg transition-all duration-300 ${isHomePage
                                        ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50'
                                        : 'bg-white/5 border border-white/10 hover:border-neon-cyan/50 hover:bg-gradient-to-r hover:from-neon-cyan/10 hover:to-electric-purple/10'
                                        }`}
                                >
                                    {/* Glow effect */}
                                    <span className={`absolute inset-0 rounded-lg bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isHomePage ? 'opacity-50' : ''}`}></span>

                                    <Home className={`w-5 h-5 relative z-10 transition-all duration-300 ${isHomePage
                                        ? 'text-neon-cyan'
                                        : 'text-gray-400 group-hover:text-neon-cyan group-hover:scale-110'
                                        }`} />

                                    {/* Active indicator */}
                                    {isHomePage && (
                                        <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-neon-cyan animate-pulse"></span>
                                    )}
                                </button>

                                {/* Tooltip */}
                                {showHomeTooltip && (
                                    <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 px-3 py-1.5 rounded-lg bg-gray-900 border border-neon-cyan/30 whitespace-nowrap opacity-0 animate-fade-in">
                                        <span className="text-xs text-gray-300">
                                            {isHomePage ? 'Scroll to top' : 'Back to home'}
                                        </span>
                                        {/* Arrow */}
                                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 border-l border-t border-neon-cyan/30 rotate-45"></div>
                                    </div>
                                )}
                            </div>

                            {/* Navigation Links */}
                            {/* Solutions Dropdown */}
                            <div className="relative group">
                                <button className="text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors">
                                    Solutions
                                </button>

                                {/* Hover Sidebar - Solutions Categories */}
                                <div className="absolute left-0 top-full mt-2 w-96 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-2xl shadow-neon-cyan/10 p-4">
                                        {/* Arrow pointer */}
                                        <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 transform rotate-45"></div>

                                        {/* Solutions Grid */}
                                        <div className="relative z-10">
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Industry Solutions</h4>
                                            <div className="grid grid-cols-2 gap-2 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
                                                {solutionCategories.map((solution) => {
                                                    const Icon = solution.icon;
                                                    return (
                                                        <a
                                                            key={solution.slug}
                                                            href={`/solutions/${solution.slug}`}
                                                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-gradient-to-r ${solution.hoverColor} transition-all group/item border border-transparent hover:border-white/10`}
                                                        >
                                                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${solution.color} flex items-center justify-center flex-shrink-0`}>
                                                                <Icon className={`w-4 h-4 ${solution.iconColor}`} />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-xs font-semibold text-white group-hover/item:text-neon-cyan transition-colors truncate">
                                                                    {solution.label}
                                                                </p>
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            {/* Other Nav Links */}
                            {/* Platform Dropdown */}
                            <div className="relative group">
                                <button className="text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors">
                                    Platform
                                </button>

                                {/* Platform Dropdown Menu */}
                                <div className="absolute left-0 top-full mt-2 w-96 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-2xl shadow-neon-cyan/10 p-4">
                                        <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 transform rotate-45"></div>

                                        <div className="relative z-10">
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Platform</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                {platformItems.map((item) => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <a
                                                            key={item.label}
                                                            href={item.href}
                                                            className={`flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r ${item.hoverColor} transition-all group/item border border-transparent hover:border-white/10`}
                                                        >
                                                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                                                <Icon className={`w-5 h-5 ${item.iconColor}`} />
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-sm font-semibold text-white group-hover/item:text-neon-cyan transition-colors">
                                                                    {item.label}
                                                                </p>
                                                                <p className="text-xs text-gray-500 leading-tight mt-0.5">
                                                                    {item.description}
                                                                </p>
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <a href="/insights" className="text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors">
                                Insights
                            </a>
                            <a href="#company" className="text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors">
                                Company
                            </a>

                            {/* Resources Dropdown */}
                            <div className="relative group">
                                <button className="text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors">
                                    Resources
                                </button>

                                {/* Resources Dropdown Menu */}
                                <div className="absolute left-0 top-full mt-2 w-96 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-2xl shadow-neon-cyan/10 p-4">
                                        <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 transform rotate-45"></div>

                                        <div className="relative z-10">
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Resources</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                {resourcesItems.map((item) => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <a
                                                            key={item.label}
                                                            href={item.href}
                                                            className={`flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r ${item.hoverColor} transition-all group/item border border-transparent hover:border-white/10`}
                                                        >
                                                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                                                <Icon className={`w-5 h-5 ${item.iconColor}`} />
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-sm font-semibold text-white group-hover/item:text-neon-cyan transition-colors">
                                                                    {item.label}
                                                                </p>
                                                                <p className="text-xs text-gray-500 leading-tight mt-0.5">
                                                                    {item.description}
                                                                </p>
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Search Bar & CTA */}
                        <div className="hidden md:flex items-center gap-4">
                            {/* Search with Autocomplete */}
                            <div className="relative" ref={searchRef}>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all group">
                                    <Search className="w-4 h-4 text-gray-400 group-hover:text-neon-cyan transition-colors flex-shrink-0" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Search ADRACA..."
                                        className="bg-transparent border-none outline-none text-sm text-gray-300 placeholder-gray-500 w-48 focus:w-64 transition-all duration-300"
                                    />
                                    {searchQuery && (
                                        <button
                                            onClick={handleSearchClear}
                                            className="flex-shrink-0 hover:bg-white/10 rounded p-0.5 transition-colors"
                                        >
                                            <XCircle className="w-4 h-4 text-gray-500 hover:text-gray-300" />
                                        </button>
                                    )}
                                    <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 text-xs text-gray-500 flex-shrink-0">
                                        ⌘K
                                    </kbd>
                                </div>

                                {/* Autocomplete Dropdown */}
                                {showAutocomplete && filteredResults.length > 0 && (
                                    <div className="absolute top-full mt-2 w-full min-w-[320px] bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-2xl shadow-neon-cyan/10 overflow-hidden animate-fade-in z-50">
                                        {/* Arrow pointer */}
                                        <div className="absolute -top-2 left-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 transform rotate-45"></div>

                                        <div className="relative z-10 p-2">
                                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                                                Quick Results
                                            </div>
                                            <div className="space-y-1">
                                                {filteredResults.map((item, index) => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <button
                                                            key={index}
                                                            onClick={() => {
                                                                router.push(item.href);
                                                                handleSearchClear();
                                                            }}
                                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group/item ${index === selectedIndex
                                                                    ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/30'
                                                                    : 'hover:bg-white/5 border border-transparent hover:border-white/10'
                                                                }`}
                                                        >
                                                            <div className={`w-9 h-9 rounded-lg bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center flex-shrink-0 ${index === selectedIndex ? 'shadow-lg shadow-neon-cyan/20' : ''
                                                                }`}>
                                                                <Icon className={`w-4 h-4 ${item.iconColor} ${index === selectedIndex ? 'scale-110' : ''
                                                                    } transition-transform`} />
                                                            </div>
                                                            <div className="flex-1 text-left">
                                                                <p className={`text-sm font-semibold transition-colors ${index === selectedIndex ? 'text-neon-cyan' : 'text-white'
                                                                    }`}>
                                                                    {item.label}
                                                                </p>
                                                                <p className="text-xs text-gray-500">
                                                                    {item.category}
                                                                </p>
                                                            </div>
                                                            {index === selectedIndex && (
                                                                <div className="flex-shrink-0 text-xs text-gray-500 bg-white/5 px-2 py-1 rounded border border-white/10">
                                                                    Enter
                                                                </div>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            {/* Footer hint */}
                                            <div className="mt-2 pt-2 border-t border-gray-700/50 px-3 py-1.5 flex items-center justify-between">
                                                <span className="text-xs text-gray-500">
                                                    Use ↑↓ to navigate
                                                </span>
                                                <button
                                                    onClick={() => setCommandOpen(true)}
                                                    className="text-xs text-neon-cyan hover:text-electric-purple transition-colors"
                                                >
                                                    Advanced Search →
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all group"
                                aria-label="Toggle theme"
                            >
                                {theme === 'dark' ? (
                                    <Sun className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 transition-colors" />
                                ) : (
                                    <Moon className="w-5 h-5 text-gray-400 group-hover:text-neon-cyan transition-colors" />
                                )}
                            </button>

                            {/* Dashboard Button with Features Menu */}
                            <div className="relative group">
                                <button
                                    className="relative px-6 py-2 rounded-lg bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 text-white font-medium text-sm hover:from-neon-cyan/30 hover:to-electric-purple/30 transition-all"
                                >
                                    <span className="relative">Dashboard</span>
                                </button>

                                {/* Hover Sidebar - Dashboard Features */}
                                <div className="absolute right-0 top-full mt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 pointer-events-none group-hover:pointer-events-auto">
                                    <div className="bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-2xl shadow-neon-cyan/10 p-4 space-y-3">
                                        {/* Arrow pointer */}
                                        <div className="absolute -top-2 right-6 w-4 h-4 bg-gray-900 border-t border-l border-gray-700 transform rotate-45"></div>

                                        {/* Dashboard Features */}
                                        <div className="relative z-10">
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Dashboard Features</h4>
                                            <div className="space-y-1">
                                                {/* ROI Calculator */}
                                                <a
                                                    href="/#"
                                                    className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-neon-cyan/10 hover:to-electric-purple/10 transition-all group/item border border-transparent hover:border-neon-cyan/20"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const elements = document.querySelectorAll('section');
                                                        const element = Array.from(elements).find(el => el.textContent?.includes('ROI') || el.textContent?.includes('Calculator'));
                                                        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-electric-purple/20 flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-5 h-5 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-white group-hover/item:text-neon-cyan transition-colors">ROI Calculator</p>
                                                        <p className="text-xs text-gray-500 leading-tight">Calculate savings & ROI</p>
                                                    </div>
                                                </a>

                                                {/* Live Labs */}
                                                <a
                                                    href="/#"
                                                    className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-electric-purple/10 hover:to-neon-cyan/10 transition-all group/item border border-transparent hover:border-electric-purple/20"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const elements = document.querySelectorAll('section');
                                                        const element = Array.from(elements).find(el => el.textContent?.includes('Live Labs') || el.textContent?.includes('Lab'));
                                                        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-purple/20 to-neon-cyan/20 flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-5 h-5 text-electric-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-white group-hover/item:text-electric-purple transition-colors">Live Labs</p>
                                                        <p className="text-xs text-gray-500 leading-tight">Interactive API demos</p>
                                                    </div>
                                                </a>

                                                {/* The Transformation */}
                                                <a
                                                    href="/#"
                                                    className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 transition-all group/item border border-transparent hover:border-green-500/20"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const elements = document.querySelectorAll('section');
                                                        const element = Array.from(elements).find(el => el.textContent?.includes('Transformation') || el.textContent?.includes('Before'));
                                                        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-white group-hover/item:text-green-400 transition-colors">The Transformation</p>
                                                        <p className="text-xs text-gray-500 leading-tight">Before/after comparison</p>
                                                    </div>
                                                </a>

                                                {/* Ecosystem */}
                                                <a
                                                    href="/#"
                                                    className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-sky-500/10 transition-all group/item border border-transparent hover:border-blue-500/20"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const elements = document.querySelectorAll('section');
                                                        const element = Array.from(elements).find(el => el.textContent?.includes('Ecosystem') || el.textContent?.includes('Integration'));
                                                        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-sky-500/20 flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-white group-hover/item:text-blue-400 transition-colors">Ecosystem</p>
                                                        <p className="text-xs text-gray-500 leading-tight">Integration network</p>
                                                    </div>
                                                </a>

                                                {/* Global Presence */}
                                                <a
                                                    href="/#"
                                                    className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-electric-purple/10 hover:to-pink-500/10 transition-all group/item border border-transparent hover:border-electric-purple/20"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        const elements = document.querySelectorAll('section');
                                                        const element = Array.from(elements).find(el => el.textContent?.includes('Global Presence') || el.textContent?.includes('Globe'));
                                                        element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                    }}
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-purple/20 to-pink-500/20 flex items-center justify-center flex-shrink-0">
                                                        <svg className="w-5 h-5 text-electric-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-white group-hover/item:text-electric-purple transition-colors">Global Presence</p>
                                                        <p className="text-xs text-gray-500 leading-tight">3D globe visualization</p>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className="border-t border-gray-700/50"></div>

                                        {/* Explore All Button */}
                                        <a
                                            href="/#"
                                            className="relative z-10 w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan/10 to-electric-purple/10 border border-neon-cyan/30 text-neon-cyan text-sm font-semibold hover:from-neon-cyan/20 hover:to-electric-purple/20 transition-all flex items-center justify-center gap-2 group/btn"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                            }}
                                        >
                                            <span>Explore All Features</span>
                                            <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Client Portal Button */}
                            <a
                                href="/portal"
                                className="relative px-6 py-2 rounded-lg border-2 border-neon-cyan/50 text-neon-cyan font-medium text-sm hover:bg-neon-cyan/10 transition-all group overflow-hidden"
                            >
                                {/* Glowing effect */}
                                <span className="absolute inset-0 bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                <span className="relative">Client Portal</span>
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-gray-400 hover:text-neon-cyan transition-colors"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden py-4 border-t border-white/10">
                            <div className="flex flex-col gap-4">
                                {/* Mobile Search */}
                                <button
                                    onClick={() => {
                                        setCommandOpen(true);
                                        setMobileMenuOpen(false);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all text-left"
                                >
                                    <Search className="w-4 h-4 text-gray-400" />
                                    <span className="text-sm text-gray-400">Ask ADRACA Intelligence...</span>
                                </button>

                                {/* Mobile Home Button */}
                                <button
                                    onClick={() => {
                                        handleHomeClick();
                                        setMobileMenuOpen(false);
                                    }}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-left ${isHomePage
                                        ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-purple/20 border border-neon-cyan/50 text-neon-cyan'
                                        : 'bg-white/5 border border-white/10 hover:border-neon-cyan/30 text-gray-400'
                                        }`}
                                >
                                    <Home className="w-4 h-4" />
                                    <span className="text-sm font-medium">
                                        {isHomePage ? 'Scroll to top' : 'Home'}
                                    </span>
                                    {isHomePage && (
                                        <span className="ml-auto w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                                    )}
                                </button>

                                {/* Mobile Solutions Expandable Section */}
                                <div className="px-2">
                                    <button
                                        onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                                        className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
                                    >
                                        <span>Solutions</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileSolutionsOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {mobileSolutionsOpen && (
                                        <div className="mt-2 space-y-1 pl-4">
                                            {solutionCategories.map((solution) => {
                                                const Icon = solution.icon;
                                                return (
                                                    <a
                                                        key={solution.slug}
                                                        href={`/solutions/${solution.slug}`}
                                                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-all group"
                                                        onClick={() => {
                                                            setMobileMenuOpen(false);
                                                            setMobileSolutionsOpen(false);
                                                        }}
                                                    >
                                                        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${solution.color.replace('/20', '/10')} flex items-center justify-center flex-shrink-0`}>
                                                            <Icon className={`w-3.5 h-3.5 ${solution.iconColor}`} />
                                                        </div>
                                                        <span className="text-xs text-gray-400 group-hover:text-gray-300">{solution.label}</span>
                                                    </a>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                {/* Other Mobile Nav Links */}
                                <a
                                    href="#platform"
                                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Platform
                                </a>
                                <a
                                    href="/insights"
                                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Insights
                                </a>
                                <a
                                    href="#company"
                                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Company
                                </a>
                                <a
                                    href="#resources"
                                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Resources
                                </a>

                                {/* Mobile Client Portal Button */}
                                <a
                                    href="/portal"
                                    className="mx-4 px-6 py-2 rounded-lg border-2 border-neon-cyan/50 text-neon-cyan font-medium text-sm text-center hover:bg-neon-cyan/10 transition-all"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Client Portal
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Command Palette */}
            <CommandPalette open={commandOpen} setOpen={setCommandOpen} />
        </>
    );
}
