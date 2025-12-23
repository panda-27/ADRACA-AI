"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
    Search, FileText, Calculator, Book, TrendingUp, Zap,
    Heart, ShoppingCart, Factory, Truck, DollarSign, Radio,
    Code2, Video, Calendar, MessageSquare
} from "lucide-react";

interface CommandPaletteProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

// Enhanced search data with Solutions and more categories
const searchData = [
    {
        category: "Popular Searches",
        items: [
            { icon: TrendingUp, label: "ROI Calculator", href: "/#", keywords: "roi return investment calculator" },
            { icon: Heart, label: "Healthcare Solutions", href: "/solutions/healthcare", keywords: "healthcare medical life sciences" },
            { icon: ShoppingCart, label: "Retail & E-commerce", href: "/solutions/retail", keywords: "retail ecommerce shopping" },
            { icon: Code2, label: "API Documentation", href: "#api-docs", keywords: "api docs documentation" },
        ],
    },
    {
        category: "Solutions",
        items: [
            { icon: Heart, label: "Healthcare & Life Sciences", href: "/solutions/healthcare", keywords: "healthcare medical" },
            { icon: ShoppingCart, label: "Retail & E-commerce", href: "/solutions/retail", keywords: "retail shopping" },
            { icon: Factory, label: "Manufacturing", href: "/solutions/manufacturing", keywords: "manufacturing production" },
            { icon: Truck, label: "Supply Chain & Logistics", href: "/solutions/supply-chain", keywords: "supply chain logistics" },
            { icon: DollarSign, label: "Financial Services", href: "/solutions/financial", keywords: "finance banking" },
            { icon: Radio, label: "Telecom", href: "/solutions/telecom", keywords: "telecom telecommunications" },
        ],
    },
    {
        category: "Platform",
        items: [
            { icon: Code2, label: "API Documentation", href: "#api-docs", keywords: "api documentation reference" },
            { icon: Book, label: "SDKs & Libraries", href: "#sdks", keywords: "sdk library client" },
            { icon: Zap, label: "Developer Tools", href: "#dev-tools", keywords: "tools debugging testing" },
            { icon: TrendingUp, label: "Integration Guides", href: "#guides", keywords: "integration tutorial guide" },
        ],
    },
    {
        category: "Resources",
        items: [
            { icon: FileText, label: "Blog & Articles", href: "#blog", keywords: "blog article insights" },
            { icon: FileText, label: "Case Studies", href: "#case-studies", keywords: "case study success story" },
            { icon: Book, label: "Whitepapers", href: "#whitepapers", keywords: "whitepaper research paper" },
            { icon: Video, label: "Video Library", href: "#videos", keywords: "video tutorial training" },
            { icon: Calendar, label: "Webinars & Events", href: "#events", keywords: "webinar event session" },
            { icon: MessageSquare, label: "Community", href: "#community", keywords: "community forum discussion" },
        ],
    },
    {
        category: "Tools",
        items: [
            { icon: Calculator, label: "ROI Calculator", href: "/#", keywords: "roi calculator return investment" },
            { icon: TrendingUp, label: "Performance Dashboard", href: "/dashboard/performance", keywords: "dashboard performance analytics" },
            { icon: Zap, label: "Live Labs", href: "/#", keywords: "labs demo sandbox" },
        ],
    },
];

export function CommandPalette({ open, setOpen }: CommandPaletteProps) {
    const [search, setSearch] = useState("");

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen(!open);
            }
            if (e.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, [open, setOpen]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
        >
            <div
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl px-4"
                onClick={(e) => e.stopPropagation()}
            >
                <Command className="glass-panel rounded-2xl shadow-2xl border-neon-cyan/20 overflow-hidden">
                    <div className="flex items-center border-b border-white/10 px-4">
                        <Search className="w-5 h-5 text-neon-cyan mr-3" />
                        <Command.Input
                            value={search}
                            onValueChange={setSearch}
                            placeholder="Ask ADRACA Intelligence..."
                            className="flex h-14 w-full bg-transparent text-white placeholder:text-gray-500 outline-none"
                        />
                        <kbd className="hidden sm:inline-flex h-6 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-2 text-xs text-gray-400">
                            ESC
                        </kbd>
                    </div>

                    <Command.List className="max-h-96 overflow-y-auto p-2">
                        <Command.Empty className="py-6 text-center text-sm text-gray-500">
                            No results found.
                        </Command.Empty>

                        {searchData.map((group) => (
                            <Command.Group
                                key={group.category}
                                heading={group.category}
                                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-electric-purple"
                            >
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Command.Item
                                            key={item.label}
                                            value={item.label}
                                            onSelect={() => {
                                                setOpen(false);
                                                // In a real app, navigate to item.href
                                                console.log("Navigate to:", item.href);
                                            }}
                                            className="flex items-center gap-3 px-3 py-3 text-sm rounded-lg cursor-pointer transition-colors hover:bg-white/5 aria-selected:bg-white/10 aria-selected:text-neon-cyan"
                                        >
                                            <Icon className="w-4 h-4" />
                                            <span>{item.label}</span>
                                        </Command.Item>
                                    );
                                })}
                            </Command.Group>
                        ))}
                    </Command.List>

                    <div className="border-t border-white/10 px-4 py-3 text-xs text-gray-500 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                                <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5">↑</kbd>
                                <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5">↓</kbd>
                                <span className="ml-1">to navigate</span>
                            </span>
                            <span className="flex items-center gap-1">
                                <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5">↵</kbd>
                                <span className="ml-1">to select</span>
                            </span>
                        </div>
                        <span>Powered by ADRACA Intelligence</span>
                    </div>
                </Command>
            </div>
        </div>
    );
}
