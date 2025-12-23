"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ReactFlow,
    Node,
    Edge,
    Background,
    useNodesState,
    useEdgesState,
    NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Database, Cloud, BarChart, X, Sparkles } from "lucide-react";

// Node data interface
interface NodeData extends Record<string, unknown> {
    label: string;
    description: string;
    type: "engine" | "source";
    integrations?: string[];
    dataTypes?: string[];
    status?: string;
    icon?: string;
}

// Custom Center Node (ADRACA Engine)
function CenterNode({ data }: NodeProps) {
    const nodeData = data as NodeData;
    return (
        <div className="relative">
            {/* Pulsing glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-electric-purple rounded-full blur-xl opacity-50 animate-pulse"></div>

            {/* Main node */}
            <div className="relative bg-gradient-to-br from-neon-cyan via-electric-purple to-neon-cyan bg-size-200 animate-gradient rounded-full w-32 h-32 flex items-center justify-center border-4 border-white/20 shadow-2xl">
                <div className="text-center">
                    <Sparkles className="w-8 h-8 text-white mx-auto mb-1" />
                    <div className="text-white font-bold text-sm">{nodeData.label}</div>
                </div>
            </div>
        </div>
    );
}

// Custom Source Node
function SourceNode({ data }: NodeProps) {
    const nodeData = data as NodeData;
    const getIcon = () => {
        switch (nodeData.icon) {
            case "sap":
                return <BarChart className="w-6 h-6 text-white" />;
            case "salesforce":
                return <Cloud className="w-6 h-6 text-white" />;
            case "oracle":
                return <Database className="w-6 h-6 text-white" />;
            case "aws":
                return <Cloud className="w-6 h-6 text-white" />;
            default:
                return <Database className="w-6 h-6 text-white" />;
        }
    };

    const getColor = () => {
        switch (nodeData.icon) {
            case "sap":
                return "from-blue-500 to-blue-600";
            case "salesforce":
                return "from-sky-500 to-sky-600";
            case "oracle":
                return "from-red-500 to-red-600";
            case "aws":
                return "from-orange-500 to-orange-600";
            default:
                return "from-gray-500 to-gray-600";
        }
    };

    return (
        <div className={`bg-gradient-to-br ${getColor()} rounded-xl w-24 h-24 flex items-center justify-center border-2 border-white/30 shadow-lg hover:scale-105 transition-transform cursor-pointer`}>
            <div className="text-center">
                {getIcon()}
                <div className="text-white font-semibold text-xs mt-1">{nodeData.label}</div>
            </div>
        </div>
    );
}

// Node types
const nodeTypes = {
    center: CenterNode,
    source: SourceNode,
};

export function EcosystemMap() {
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);

    // Define nodes
    const initialNodes: Node[] = [
        // Center node - ADRACA Engine
        {
            id: "adraca",
            type: "center",
            position: { x: 400, y: 250 },
            data: {
                label: "ADRACA Engine",
                description: "AI-powered central processing engine that orchestrates data flow, performs advanced analytics, and delivers intelligent insights across your enterprise ecosystem.",
                type: "engine",
                integrations: ["Real-time Processing", "ML/AI Analytics", "Data Orchestration", "Smart Routing"],
                dataTypes: ["Structured", "Unstructured", "Real-time Streams", "Batch"],
                status: "Active",
            },
            draggable: false,
        },
        // Source nodes
        {
            id: "sap",
            type: "source",
            position: { x: 150, y: 100 },
            data: {
                label: "SAP",
                description: "Enterprise Resource Planning (ERP) system providing business process management across finance, HR, supply chain, and operations.",
                type: "source",
                integrations: ["ERP Data", "Financial Records", "Supply Chain"],
                dataTypes: ["Business Transactions", "Financial Data", "Operational Metrics"],
                status: "Connected",
                icon: "sap",
            },
            draggable: false,
        },
        {
            id: "salesforce",
            type: "source",
            position: { x: 650, y: 100 },
            data: {
                label: "Salesforce",
                description: "Customer Relationship Management (CRM) platform managing sales pipelines, customer interactions, and marketing automation.",
                type: "source",
                integrations: ["CRM Data", "Sales Pipeline", "Customer Analytics"],
                dataTypes: ["Customer Records", "Sales Data", "Marketing Metrics"],
                status: "Connected",
                icon: "salesforce",
            },
            draggable: false,
        },
        {
            id: "oracle",
            type: "source",
            position: { x: 150, y: 400 },
            data: {
                label: "Oracle",
                description: "Enterprise database and cloud solutions providing secure data storage, management, and business intelligence capabilities.",
                type: "source",
                integrations: ["Database", "Cloud Storage", "Business Intelligence"],
                dataTypes: ["Relational Data", "Cloud Objects", "Analytics"],
                status: "Connected",
                icon: "oracle",
            },
            draggable: false,
        },
        {
            id: "aws",
            type: "source",
            position: { x: 650, y: 400 },
            data: {
                label: "AWS",
                description: "Amazon Web Services cloud infrastructure providing scalable computing, storage, and data processing capabilities.",
                type: "source",
                integrations: ["Cloud Infrastructure", "Data Lakes", "Serverless"],
                dataTypes: ["Cloud Storage", "Streaming Data", "Compute Workloads"],
                status: "Connected",
                icon: "aws",
            },
            draggable: false,
        },
    ];

    // Define edges with animation
    const initialEdges: Edge[] = [
        {
            id: "sap-adraca",
            source: "sap",
            target: "adraca",
            animated: true,
            style: { stroke: "#3b82f6", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed" as const, color: "#3b82f6" },
        },
        {
            id: "salesforce-adraca",
            source: "salesforce",
            target: "adraca",
            animated: true,
            style: { stroke: "#0ea5e9", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed" as const, color: "#0ea5e9" },
        },
        {
            id: "oracle-adraca",
            source: "oracle",
            target: "adraca",
            animated: true,
            style: { stroke: "#ef4444", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed" as const, color: "#ef4444" },
        },
        {
            id: "aws-adraca",
            source: "aws",
            target: "adraca",
            animated: true,
            style: { stroke: "#f97316", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed" as const, color: "#f97316" },
        },
    ];

    const [nodes] = useNodesState(initialNodes);
    const [edges] = useEdgesState(initialEdges);

    const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
        setSelectedNode(node);
    }, []);

    const closeSidebar = () => {
        setSelectedNode(null);
    };

    return (
        <section className="py-24 px-4 bg-obsidian relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-electric-purple/5"></div>

            <div className="container mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-neon-cyan to-electric-purple bg-clip-text text-transparent">
                            Ecosystem
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Seamlessly connect with your entire technology stack
                    </p>
                </motion.div>

                {/* Ecosystem Map */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 relative">
                        {/* React Flow Container */}
                        <div className="h-[600px] rounded-2xl overflow-hidden border border-gray-700 bg-gray-950">
                            <ReactFlow
                                nodes={nodes}
                                edges={edges}
                                onNodeClick={onNodeClick}
                                nodeTypes={nodeTypes}
                                fitView
                                panOnDrag={false}
                                zoomOnScroll={false}
                                zoomOnPinch={false}
                                zoomOnDoubleClick={false}
                                nodesDraggable={false}
                                nodesConnectable={false}
                                elementsSelectable={true}
                                preventScrolling={true}
                                minZoom={1}
                                maxZoom={1}
                                defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                            >
                                <Background color="#1f2937" gap={16} />
                            </ReactFlow>
                        </div>

                        {/* Instructions */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-400">
                                Click on any node to view integration details
                            </p>
                        </div>

                        {/* Details Sidebar */}
                        <AnimatePresence>
                            {selectedNode && (
                                <motion.div
                                    initial={{ x: "100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="absolute top-0 right-0 h-full w-80 bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl border-l border-gray-700 rounded-r-3xl p-6 overflow-y-auto"
                                >
                                    {/* Close button */}
                                    <button
                                        onClick={closeSidebar}
                                        className="absolute top-4 right-4 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>

                                    {/* Node details */}
                                    <div className="mt-8">
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            {(selectedNode.data as NodeData).label}
                                        </h3>

                                        <div className="inline-block px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-lg mb-4">
                                            <p className="text-xs text-green-400 font-semibold">
                                                {(selectedNode.data as NodeData).status}
                                            </p>
                                        </div>

                                        <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                                            {(selectedNode.data as NodeData).description}
                                        </p>

                                        {(selectedNode.data as NodeData).integrations && (
                                            <div className="mb-6">
                                                <h4 className="text-sm font-bold text-neon-cyan mb-3">
                                                    Key Integrations
                                                </h4>
                                                <div className="space-y-2">
                                                    {(selectedNode.data as NodeData).integrations?.map((integration, idx) => (
                                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan"></div>
                                                            {integration}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {(selectedNode.data as NodeData).dataTypes && (
                                            <div>
                                                <h4 className="text-sm font-bold text-electric-purple mb-3">
                                                    Data Types
                                                </h4>
                                                <div className="space-y-2">
                                                    {(selectedNode.data as NodeData).dataTypes?.map((dataType, idx) => (
                                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-electric-purple"></div>
                                                            {dataType}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            <style jsx global>{`
                @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                }
                
                .bg-size-200 {
                    background-size: 200% 200%;
                }
            `}</style>
        </section>
    );
}
