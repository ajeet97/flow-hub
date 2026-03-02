import React, { useState } from 'react';
import { Zap, Brain, Shield, TrendingUp, Users, Layers, Sparkles, DollarSign, Bot, Lock } from 'lucide-react';

const ProjectIdeas = () => {
    const [selectedIdea, setSelectedIdea] = useState(0);

    const ideas = [
        {
            title: "AI-Powered PYUSD Treasury Manager",
            tagline: "Autonomous agents manage stablecoin yields across chains",
            tracks: ["PayPal/PYUSD", "ASI Alliance ($10k)", "Pyth Network", "Lit Protocol", "Hedera"],
            prizePool: "$10,000+ across 5 tracks",
            icon: <Brain className="w-8 h-8" />,
            gradient: "from-purple-900 to-pink-900",
            description: "AI agents autonomously optimize PYUSD yields across DeFi protocols using real-time data and cross-chain execution",
            keyFeatures: [
                "AI agents scan 50+ DeFi protocols for best PYUSD yields",
                "Automatic rebalancing based on risk scores and APY changes",
                "Natural language interaction via ASI:One chat",
                "MeTTa knowledge graphs for protocol safety analysis",
                "Lit PKP for secure cross-chain fund management",
                "Pyth price feeds for real-time yield calculations",
                "Deploy on Hedera for 3s finality and low fees"
            ],
            techStack: {
                "Smart Contracts": ["YieldVault.sol - Main treasury manager", "StrategyRouter.sol - Protocol integrations", "RiskManager.sol - Position limits & safety"],
                "AI Agents": ["YieldScanner - Finds opportunities", "RiskAnalyzer - Evaluates protocol safety", "Executor - Performs rebalancing", "ChatAgent - User interaction via ASI:One"],
                "Integration": ["Pyth: Real-time APY & TVL data", "Lit: Cross-chain signing for rebalancing", "MeTTa: Protocol reputation knowledge graph", "Hedera: Fast settlement chain"]
            },
            uniqueValue: "Unlike passive stablecoin vaults, AI agents actively hunt for opportunities, understand market conditions via MeTTa reasoning, and chat naturally with users"
        },
        {
            title: "PYUSD Payment Streaming Protocol",
            tagline: "Real-time salary & subscription payments with AI negotiation",
            tracks: ["PayPal/PYUSD", "Yellow Network", "ASI Alliance ($10k)", "Lit Protocol", "Pyth Network"],
            prizePool: "$10,000+ across 5 tracks",
            icon: <Zap className="w-8 h-8" />,
            gradient: "from-blue-900 to-cyan-900",
            description: "Stream PYUSD payments per second for salaries, subscriptions, and services with AI agents that negotiate terms and handle disputes",
            keyFeatures: [
                "Stream payments per second instead of monthly",
                "Workers can withdraw earned amount anytime",
                "AI agents negotiate payment terms between parties",
                "Yellow state channels for gas-free streaming",
                "Automatic pauses based on performance metrics",
                "Multi-chain support via Lit Protocol",
                "Dynamic rate adjustments using Pyth feeds"
            ],
            techStack: {
                "Smart Contracts": ["StreamManager.sol - Create/manage streams", "PaymentChannel.sol - Yellow integration", "DisputeResolver.sol - AI-mediated conflicts"],
                "AI Agents": ["NegotiatorAgent - Terms & pricing", "MonitorAgent - Stream health checks", "DisputeAgent - Mediates conflicts via MeTTa reasoning"],
                "Integration": ["Yellow: Gas-free payment streaming", "Lit: Cross-chain stream management", "ASI:One: Chat interface for setup", "Pyth: Currency conversion rates"]
            },
            uniqueValue: "First streaming protocol with AI-powered negotiation and dispute resolution. Workers get paid continuously, not monthly. Employers pause instantly if needed."
        },
        {
            title: "Cross-Chain PYUSD Yield Aggregator",
            tagline: "Optimal yield across 10+ chains with parallel execution",
            tracks: ["PayPal/PYUSD", "Arcology Network", "Avail", "Pyth Network", "Blockscout"],
            prizePool: "$8,000+ across 5 tracks",
            icon: <TrendingUp className="w-8 h-8" />,
            gradient: "from-green-900 to-emerald-900",
            description: "Deposit PYUSD once, earn yields from multiple chains simultaneously using modular architecture and parallel execution",
            keyFeatures: [
                "Single deposit earns from Ethereum, Polygon, Arbitrum, etc.",
                "Parallel execution on Arcology for 1000s TPS",
                "Avail DA ensures cross-chain state consistency",
                "Automatic rebalancing to highest yields",
                "Gas optimization through batch operations",
                "Blockscout explorer for transparency",
                "Real-time yield analytics via Pyth"
            ],
            techStack: {
                "Smart Contracts": ["MasterVault.sol - Main entry point", "ChainAdapter.sol - Per-chain logic", "RebalanceEngine.sol - Parallel execution optimizer"],
                "Infrastructure": ["Arcology: Parallel rebalancing transactions", "Avail: Cross-chain data availability", "Blockscout: Custom analytics dashboard", "Pyth: Multi-chain yield tracking"]
            },
            uniqueValue: "Only aggregator using parallel execution + modular DA. Can process 100s of deposits simultaneously while maintaining consistent state across chains."
        },
        {
            title: "PYUSD Privacy Payments with ZK",
            tagline: "Private stablecoin transactions with compliance features",
            tracks: ["PayPal/PYUSD", "Lit Protocol", "Yellow Network", "Hedera"],
            prizePool: "$6,000+ across 4 tracks",
            icon: <Lock className="w-8 h-8" />,
            gradient: "from-indigo-900 to-purple-900",
            description: "Private PYUSD payments using Lit's encryption while maintaining optional compliance for businesses",
            keyFeatures: [
                "Encrypted payment amounts and recipients",
                "Selective disclosure for compliance/audits",
                "Fast private payments on Hedera (3s finality)",
                "State channels for instant confirmations",
                "Business compliance mode (optional transparency)",
                "Decentralized key management via Lit",
                "Privacy-preserving merchant checkout"
            ],
            techStack: {
                "Smart Contracts": ["PrivateVault.sol - Encrypted balances", "ComplianceModule.sol - Selective disclosure", "MerchantGateway.sol - Business payments"],
                "Privacy Layer": ["Lit: Encryption & decryption", "Yellow: Private state channels", "Hedera: Fast private settlement"]
            },
            uniqueValue: "First privacy solution specifically for stablecoins that balances user privacy with business compliance needs. Perfect for payroll, invoicing, etc."
        },
        {
            title: "PYUSD DeFi Insurance Protocol",
            tagline: "AI agents underwrite smart contract risk for PYUSD deposits",
            tracks: ["PayPal/PYUSD", "ASI Alliance ($10k)", "Pyth Network", "Lit Protocol", "Arcology"],
            prizePool: "$10,000+ across 5 tracks",
            icon: <Shield className="w-8 h-8" />,
            gradient: "from-orange-900 to-red-900",
            description: "AI agents analyze smart contract risk and provide insurance coverage for PYUSD deposits in DeFi protocols",
            keyFeatures: [
                "AI agents audit smart contracts in real-time",
                "MeTTa reasoning over historical exploit data",
                "Automatic coverage pricing based on risk",
                "Instant claims processing via agents",
                "Pool multiple protocols for risk diversification",
                "Parallel claim processing on Arcology",
                "Pyth feeds for TVL and market monitoring"
            ],
            techStack: {
                "Smart Contracts": ["InsurancePool.sol - Premium & claims", "RiskOracle.sol - AI risk scores", "ClaimProcessor.sol - Automated payouts"],
                "AI Agents": ["AuditorAgent - Code analysis", "PricingAgent - Premium calculation", "ClaimAgent - Validates & processes claims"],
                "Integration": ["MeTTa: Historical exploit knowledge", "Pyth: Protocol health metrics", "Arcology: Fast claim processing", "Lit: Multi-sig claim approvals"]
            },
            uniqueValue: "First insurance where AI agents do the underwriting. Real-time risk assessment, instant claims, no human bottlenecks. Protects PYUSD users from rug pulls."
        },
        {
            title: "PYUSD Social Payments Network",
            tagline: "Venmo for crypto with AI fraud detection",
            tracks: ["PayPal/PYUSD", "ASI Alliance ($10k)", "Yellow Network", "Hedera", "Lit Protocol"],
            prizePool: "$10,000+ across 5 tracks",
            icon: <Users className="w-8 h-8" />,
            gradient: "from-pink-900 to-rose-900",
            description: "Social payment app for PYUSD with AI-powered fraud detection, instant settlements, and natural language payments",
            keyFeatures: [
                "Pay friends via chat: 'Send @alice $50 for dinner'",
                "AI fraud detection analyzes transaction patterns",
                "Split bills automatically with groups",
                "Instant settlements via Yellow state channels",
                "Deploy on Hedera for sub-cent fees",
                "Cross-chain friend payments via Lit",
                "Request money via ASI:One chatbot"
            ],
            techStack: {
                "Smart Contracts": ["SocialWallet.sol - Friend network", "SplitBill.sol - Group payments", "FraudGuard.sol - Security checks"],
                "AI Agents": ["PaymentAgent - Natural language parsing", "FraudAgent - Anomaly detection", "NotificationAgent - Transaction alerts"],
                "Integration": ["ASI:One: Chat-based payments", "Yellow: Instant P2P transfers", "Hedera: Low-cost transactions", "Lit: Cross-chain identity"]
            },
            uniqueValue: "Web3's first truly social payment app. Chat naturally with AI, instant transfers, and fraud protection. Makes PYUSD as easy as Venmo but decentralized."
        }
    ];

    const idea = ideas[selectedIdea];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        PYUSD Multi-Track Projects
                    </h1>
                    <p className="text-xl text-slate-300">Maximize your prize potential by stacking multiple sponsor tracks</p>
                    <div className="mt-4 inline-block bg-yellow-500/20 border border-yellow-500/40 rounded-lg px-6 py-3">
                        <p className="text-yellow-300 font-semibold">💡 Strategy: Build once, qualify for 4-5 tracks = $6k-$10k+ prize pool</p>
                    </div>
                </div>

                {/* Project Selector */}
                <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
                    {ideas.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedIdea(idx)}
                            className={`p-4 rounded-xl transition-all transform hover:scale-105 ${selectedIdea === idx
                                ? `bg-gradient-to-br ${item.gradient} border-2 border-white/40 shadow-2xl`
                                : 'bg-slate-800/50 border border-slate-700 hover:border-slate-600'
                                }`}
                        >
                            <div className={`mb-2 ${selectedIdea === idx ? 'text-white' : 'text-slate-400'}`}>
                                {item.icon}
                            </div>
                            <div className={`text-sm font-bold ${selectedIdea === idx ? 'text-white' : 'text-slate-300'}`}>
                                {item.title.split(' ').slice(0, 3).join(' ')}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Selected Project Details */}
                <div className={`bg-gradient-to-br ${idea.gradient} rounded-2xl p-1 mb-8`}>
                    <div className="bg-slate-900 rounded-xl p-8">
                        <div className="flex items-start gap-6 mb-6">
                            <div className={`bg-gradient-to-br ${idea.gradient} p-4 rounded-xl`}>
                                {idea.icon}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-4xl font-bold mb-2">{idea.title}</h2>
                                <p className="text-xl text-slate-300 mb-4">{idea.tagline}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {idea.tracks.map((track, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-sm font-semibold text-blue-300"
                                        >
                                            {track}
                                        </span>
                                    ))}
                                </div>
                                <div className="inline-block bg-green-500/20 border border-green-500/40 rounded-lg px-4 py-2">
                                    <p className="text-green-300 font-bold">💰 {idea.prizePool}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-xl p-6 mb-6">
                            <h3 className="text-2xl font-bold mb-4">📝 Project Overview</h3>
                            <p className="text-lg text-slate-300">{idea.description}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div className="bg-slate-800/50 rounded-xl p-6">
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    <Sparkles className="w-6 h-6 text-yellow-400" />
                                    Key Features
                                </h3>
                                <ul className="space-y-3">
                                    {idea.keyFeatures.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-300">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-6">
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    <Layers className="w-6 h-6 text-purple-400" />
                                    Tech Stack
                                </h3>
                                <div className="space-y-4">
                                    {Object.entries(idea.techStack).map(([category, items], idx) => (
                                        <div key={idx}>
                                            <h4 className="font-bold text-purple-400 mb-2">{category}</h4>
                                            <ul className="space-y-1">
                                                {items.map((item: any, i: number) => (
                                                    <li key={i} className="text-sm text-slate-400 pl-4">• {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/30 rounded-xl p-6">
                            <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                                <DollarSign className="w-6 h-6 text-yellow-400" />
                                Unique Value Proposition
                            </h3>
                            <p className="text-lg text-slate-200">{idea.uniqueValue}</p>
                        </div>
                    </div>
                </div>

                {/* Implementation Roadmap */}
                <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                    <h2 className="text-3xl font-bold mb-6">🗺️ 3-Week Implementation Plan</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 rounded-xl p-6 border border-cyan-500/30">
                            <h3 className="text-xl font-bold text-cyan-400 mb-4">Week 1: Foundation</h3>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-400 font-bold">→</span>
                                    <span>Core smart contracts deployed</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-400 font-bold">→</span>
                                    <span>PYUSD integration on testnet</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-400 font-bold">→</span>
                                    <span>Basic UI prototype</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-cyan-400 font-bold">→</span>
                                    <span>Architecture documentation</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-xl p-6 border border-pink-500/30">
                            <h3 className="text-xl font-bold text-pink-400 mb-4">Week 2: Integration</h3>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-pink-400 font-bold">→</span>
                                    <span>Integrate all sponsor tech</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-pink-400 font-bold">→</span>
                                    <span>AI agents development</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-pink-400 font-bold">→</span>
                                    <span>Cross-chain testing</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-pink-400 font-bold">→</span>
                                    <span>Security audits (automated)</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-orange-900/40 to-red-900/40 rounded-xl p-6 border border-orange-500/30">
                            <h3 className="text-xl font-bold text-orange-400 mb-4">Week 3: Polish</h3>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 font-bold">→</span>
                                    <span>Multi-chain deployment</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 font-bold">→</span>
                                    <span>Demo video production</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 font-bold">→</span>
                                    <span>Live testnet demo</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 font-bold">→</span>
                                    <span>Documentation & submission</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Prize Optimization Strategy */}
                <div className="mt-8 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-6 text-green-400">🎯 Prize Optimization Strategy</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-xl font-bold mb-4">Maximum Track Coverage</h3>
                            <ul className="space-y-3 text-slate-300">
                                <li className="flex items-start gap-3">
                                    <span className="text-green-400 font-bold">1.</span>
                                    <span><strong>Start with PYUSD</strong> - All ideas use PYUSD as core asset</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-400 font-bold">2.</span>
                                    <span><strong>Add AI Agents</strong> - ASI Alliance has $10k pool across 5 prizes</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-400 font-bold">3.</span>
                                    <span><strong>Stack utility tracks</strong> - Pyth, Lit, Yellow add functionality</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-green-400 font-bold">4.</span>
                                    <span><strong>Choose fast chain</strong> - Hedera/Arcology for performance demos</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Judging Criteria Focus</h3>
                            <ul className="space-y-3 text-slate-300">
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400">✓</span>
                                    <span><strong>Real-world impact</strong> - Solve actual user problems</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400">✓</span>
                                    <span><strong>Technical depth</strong> - Show you understand each tech</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400">✓</span>
                                    <span><strong>Polish & UX</strong> - Make it feel production-ready</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400">✓</span>
                                    <span><strong>Clear demo</strong> - Show working features, not slides</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-slate-500 text-sm">
                    <p>💡 Pro Tip: Pick the idea that excites you most - passion shows in demos and matters to judges</p>
                </div>
            </div>
        </div>
    );
};

export default ProjectIdeas;