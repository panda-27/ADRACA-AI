"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Code2, Eye, User, Calendar, Activity, CreditCard, TrendingUp, CheckCircle, Copy } from "lucide-react";

type DemoType = "patient" | "transaction";
type ViewMode = "ui" | "code";

const patientData = {
    id: "PT-2024-00847",
    name: "Sarah Mitchell",
    age: 34,
    condition: "Type 2 Diabetes",
    lastVisit: "2024-12-10",
    nextAppointment: "2025-01-15",
    status: "Stable",
    medications: ["Metformin 500mg", "Lisinopril 10mg"],
    vitals: {
        bloodPressure: "120/80",
        heartRate: 72,
        bloodSugar: 105
    },
    riskScore: 0.23,
    aiRecommendation: "Continue current treatment plan. Schedule quarterly HbA1c test."
};

const transactionData = {
    id: "TXN-2024-983421",
    type: "Wire Transfer",
    amount: 125000.00,
    currency: "USD",
    sender: {
        name: "Acme Corporation",
        account: "****5678",
        bank: "First National Bank"
    },
    receiver: {
        name: "Global Industries Ltd",
        account: "****9012",
        bank: "International Commerce Bank"
    },
    timestamp: "2024-12-15T14:32:18Z",
    status: "Completed",
    verificationScore: 0.98,
    fraudRisk: "Low",
    aiAnalysis: "Transaction patterns consistent with business operations. No anomalies detected."
};

const customCodeStyle = {
    ...vscDarkPlus,
    'pre[class*="language-"]': {
        ...vscDarkPlus['pre[class*="language-"]'],
        background: '#0d1117',
        border: '1px solid rgba(0, 240, 255, 0.2)',
        borderRadius: '12px',
        padding: '1.5rem',
    },
    'code[class*="language-"]': {
        ...vscDarkPlus['code[class*="language-"]'],
        background: 'transparent',
        fontSize: '0.875rem',
        lineHeight: '1.6',
    },
};

export function LiveLabDemo() {
    const [activeDemo, setActiveDemo] = useState<DemoType>("patient");
    const [viewMode, setViewMode] = useState<ViewMode>("ui");
    const [copied, setCopied] = useState(false);

    const currentData = activeDemo === "patient" ? patientData : transactionData;
    const jsonCode = JSON.stringify(currentData, null, 2);

    const handleCopy = () => {
        navigator.clipboard.writeText(jsonCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 px-4 bg-obsidian relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-electric-purple/5 via-transparent to-neon-cyan/5"></div>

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
                            Live Labs
                        </span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Experience AI-powered data processing in real-time
                    </p>
                </motion.div>

                {/* Demo Type Selector */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex justify-center gap-4 mb-8"
                >
                    <button
                        onClick={() => setActiveDemo("patient")}
                        className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeDemo === "patient"
                                ? "bg-gradient-to-r from-neon-cyan to-electric-purple text-white shadow-lg shadow-neon-cyan/50"
                                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                            }`}
                    >
                        <User className="w-5 h-5 inline mr-2" />
                        Patient Record
                    </button>
                    <button
                        onClick={() => setActiveDemo("transaction")}
                        className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeDemo === "transaction"
                                ? "bg-gradient-to-r from-neon-cyan to-electric-purple text-white shadow-lg shadow-electric-purple/50"
                                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                            }`}
                    >
                        <CreditCard className="w-5 h-5 inline mr-2" />
                        Financial Transaction
                    </button>
                </motion.div>

                {/* View Toggle */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex justify-center mb-12"
                >
                    <div className="inline-flex bg-gray-900 rounded-xl p-1 border border-gray-800">
                        <button
                            onClick={() => setViewMode("ui")}
                            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${viewMode === "ui"
                                    ? "bg-neon-cyan text-obsidian"
                                    : "text-gray-400 hover:text-white"
                                }`}
                        >
                            <Eye className="w-4 h-4 inline mr-2" />
                            View UI
                        </button>
                        <button
                            onClick={() => setViewMode("code")}
                            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${viewMode === "code"
                                    ? "bg-neon-cyan text-obsidian"
                                    : "text-gray-400 hover:text-white"
                                }`}
                        >
                            <Code2 className="w-4 h-4 inline mr-2" />
                            View Code
                        </button>
                    </div>
                </motion.div>

                {/* Content Area */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 md:p-12 min-h-[500px]">
                        <AnimatePresence mode="wait">
                            {viewMode === "ui" ? (
                                <motion.div
                                    key="ui-view"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {activeDemo === "patient" ? (
                                        <PatientRecordCard data={patientData} />
                                    ) : (
                                        <TransactionCard data={transactionData} />
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="code-view"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative"
                                >
                                    <button
                                        onClick={handleCopy}
                                        className="absolute top-4 right-4 z-10 px-4 py-2 bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/30 rounded-lg text-neon-cyan text-sm font-medium transition-all duration-300 flex items-center gap-2"
                                    >
                                        {copied ? (
                                            <>
                                                <CheckCircle className="w-4 h-4" />
                                                Copied!
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-4 h-4" />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                    <SyntaxHighlighter
                                        language="json"
                                        style={customCodeStyle}
                                        showLineNumbers
                                        wrapLines
                                        customStyle={{
                                            margin: 0,
                                            maxHeight: '600px',
                                            overflow: 'auto',
                                        }}
                                    >
                                        {jsonCode}
                                    </SyntaxHighlighter>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function PatientRecordCard({ data }: { data: typeof patientData }) {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-700 pb-6">
                <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{data.name}</h3>
                    <p className="text-gray-400">Patient ID: {data.id}</p>
                </div>
                <div className="px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-green-400 font-semibold">{data.status}</p>
                </div>
            </div>

            {/* Basic Info */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <div className="flex items-center gap-3 mb-2">
                        <User className="w-5 h-5 text-neon-cyan" />
                        <p className="text-gray-400 text-sm">Age</p>
                    </div>
                    <p className="text-2xl font-bold text-white">{data.age} years</p>
                </div>

                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="w-5 h-5 text-electric-purple" />
                        <p className="text-gray-400 text-sm">Condition</p>
                    </div>
                    <p className="text-xl font-semibold text-white">{data.condition}</p>
                </div>

                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <div className="flex items-center gap-3 mb-2">
                        <Calendar className="w-5 h-5 text-neon-cyan" />
                        <p className="text-gray-400 text-sm">Last Visit</p>
                    </div>
                    <p className="text-lg font-semibold text-white">{data.lastVisit}</p>
                </div>
            </div>

            {/* Vitals */}
            <div className="bg-gradient-to-br from-neon-cyan/10 to-transparent border border-neon-cyan/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4">Vital Signs</h4>
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Blood Pressure</p>
                        <p className="text-xl font-bold text-neon-cyan">{data.vitals.bloodPressure}</p>
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Heart Rate</p>
                        <p className="text-xl font-bold text-neon-cyan">{data.vitals.heartRate} bpm</p>
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Blood Sugar</p>
                        <p className="text-xl font-bold text-neon-cyan">{data.vitals.bloodSugar} mg/dL</p>
                    </div>
                </div>
            </div>

            {/* AI Recommendation */}
            <div className="bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-electric-purple" />
                    AI Recommendation
                </h4>
                <p className="text-gray-300">{data.aiRecommendation}</p>
                <p className="text-sm text-gray-500 mt-2">Risk Score: {(data.riskScore * 100).toFixed(1)}%</p>
            </div>
        </div>
    );
}

function TransactionCard({ data }: { data: typeof transactionData }) {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-700 pb-6">
                <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                        ${data.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </h3>
                    <p className="text-gray-400">Transaction ID: {data.id}</p>
                </div>
                <div className="px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-green-400 font-semibold flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        {data.status}
                    </p>
                </div>
            </div>

            {/* Transaction Details */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Sender */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                    <h4 className="text-sm font-semibold text-gray-400 mb-4">SENDER</h4>
                    <p className="text-xl font-bold text-white mb-2">{data.sender.name}</p>
                    <p className="text-gray-400 mb-1">Account: {data.sender.account}</p>
                    <p className="text-gray-400">{data.sender.bank}</p>
                </div>

                {/* Receiver */}
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                    <h4 className="text-sm font-semibold text-gray-400 mb-4">RECEIVER</h4>
                    <p className="text-xl font-bold text-white mb-2">{data.receiver.name}</p>
                    <p className="text-gray-400 mb-1">Account: {data.receiver.account}</p>
                    <p className="text-gray-400">{data.receiver.bank}</p>
                </div>
            </div>

            {/* Transaction Info */}
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Type</p>
                    <p className="text-lg font-semibold text-white">{data.type}</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Currency</p>
                    <p className="text-lg font-semibold text-white">{data.currency}</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Timestamp</p>
                    <p className="text-sm font-semibold text-white">{new Date(data.timestamp).toLocaleString()}</p>
                </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-electric-purple" />
                    AI Analysis
                </h4>
                <p className="text-gray-300 mb-3">{data.aiAnalysis}</p>
                <div className="flex items-center gap-6">
                    <div>
                        <p className="text-sm text-gray-400">Verification Score</p>
                        <p className="text-lg font-bold text-neon-cyan">{(data.verificationScore * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Fraud Risk</p>
                        <p className="text-lg font-bold text-green-400">{data.fraudRisk}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
