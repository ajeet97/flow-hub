import React, { useState } from 'react';
import {
    ShoppingCart,
    Plane,
    Briefcase,
    Gamepad2,
    Heart,
    GraduationCap,
    Home,
    Coffee,
    Truck,
    Globe,
    Zap,
    Shield,
    XCircle,
    CheckCircle,
    Sparkles,
} from 'lucide-react';

const UseCases = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const useCases = [
        {
            category: "E-Commerce",
            icon: <ShoppingCart className="w-6 h-6" />,
            color: "blue",
            cases: [
                {
                    title: "Global E-Commerce Marketplace",
                    problem: "International customers struggle with currency conversion, high fees, and payment delays",
                    solution: "Shopify store accepts PYUSD from any blockchain. Customer in Japan pays from Polygon, merchant in USA receives on Ethereum instantly",
                    metrics: {
                        "Fee Savings": "95% vs traditional payment processors",
                        "Settlement Time": "Instant vs 3-7 days",
                        "Reach": "190+ countries without payment processor restrictions"
                    },
                    realExample: "WooCommerce plugin for WordPress stores - $2B+ in annual WordPress e-commerce sales could benefit"
                },
                {
                    title: "Digital Goods Marketplace",
                    problem: "Micro-transactions for $1-5 digital products eaten up by fees",
                    solution: "State channel batching means $0.001 fee per transaction. Sell ebooks, stock photos, software licenses profitably",
                    metrics: {
                        "Transaction Fee": "$0.001 vs $0.30 + 2.9% traditional",
                        "Margin Improvement": "For $2 item: Keep $1.94 vs $1.64",
                        "Volume Enabled": "Can profitably sell $0.50 items"
                    },
                    realExample: "Gumroad alternative - enabling indie creators to sell small digital products without losing 30% to fees"
                },
                {
                    title: "Cross-Border Dropshipping",
                    problem: "Suppliers in China, customers in US - payment delays and currency risk",
                    solution: "Dropshipper receives PYUSD instantly, pays supplier same day, no forex risk with stablecoin",
                    metrics: {
                        "Cash Flow": "Same day vs 14 day holds",
                        "Forex Savings": "$0 vs 3-5% conversion spreads",
                        "Working Capital": "10x less needed for inventory bridge"
                    },
                    realExample: "AliExpress sellers getting paid instantly instead of 15-day PayPal holds"
                }
            ]
        },
        {
            category: "Freelance & Gig Economy",
            icon: <Briefcase className="w-6 h-6" />,
            color: "purple",
            cases: [
                {
                    title: "International Freelance Payments",
                    problem: "Upwork/Fiverr take 20% + freelancers wait days for payment + high withdrawal fees",
                    solution: "Direct client-to-freelancer PYUSD payments. Designer in India gets paid instantly by client in Germany, any chain",
                    metrics: {
                        "Fee Reduction": "0.5% vs 20% platform + 3% withdrawal",
                        "Payment Speed": "Instant vs 5-14 days",
                        "Net Income": "Freelancer keeps 99.5% vs 75%"
                    },
                    realExample: "Upwork does $3.8B annually - freelancers losing $760M to fees could be saved"
                },
                {
                    title: "Gig Worker Daily Payouts",
                    problem: "DoorDash/Uber drivers wait weekly for payment, need FastPay ($1.99 fee)",
                    solution: "Complete delivery, get PYUSD instantly. No weekly wait, no FastPay fee, withdraw to bank anytime",
                    metrics: {
                        "Access Speed": "Instant vs weekly + $1.99",
                        "Annual Savings": "$100+ per driver (50 weeks × $1.99)",
                        "Cash Flow": "Buy gas for today with today's earnings"
                    },
                    realExample: "60M+ gig workers globally - instant access to earned money improves financial stability"
                },
                {
                    title: "Content Creator Subscriptions",
                    problem: "Patreon charges 5-12% + payment processing fees + 7-day payout holds",
                    solution: "Fans subscribe via PYUSD from any chain, creators get instant access with 0.5% fee total",
                    metrics: {
                        "Creator Earnings": "Keep 99.5% vs 85-90%",
                        "Global Access": "Accept from regions Stripe doesn't support",
                        "No Chargebacks": "Blockchain payments are final"
                    },
                    realExample: "Patreon processes $2B annually - creators losing $200M-$300M to platform + payment fees"
                }
            ]
        },
        {
            category: "Travel & Hospitality",
            icon: <Plane className="w-6 h-6" />,
            color: "cyan",
            cases: [
                {
                    title: "Hotel Booking Platform",
                    problem: "Booking.com charges hotels 15-20%, credit card fees another 3%, chargebacks common",
                    solution: "P2P hotel bookings with PYUSD. Guest pays upfront (no chargebacks), hotel receives 99.5%, instant settlement",
                    metrics: {
                        "Hotel Revenue": "Keep 96.5% vs 77-82%",
                        "Chargeback Loss": "$0 vs 1-2% of revenue",
                        "Cash Flow": "Immediate vs 30-day holds"
                    },
                    realExample: "Boutique hotels and B&Bs competing with Airbnb - save $15-20 per $100 booking"
                },
                {
                    title: "Travel Experience Marketplace",
                    problem: "Local tour guides lose 30% to GetYourGuide/Viator + wait weeks for payment",
                    solution: "Tourist books tour in PYUSD, guide gets paid instantly after tour completion, smart contract holds funds",
                    metrics: {
                        "Guide Income": "Keep 99.5% vs 70%",
                        "Trust": "Smart contract escrow protects both parties",
                        "Settlement": "1 hour after tour vs 30 days"
                    },
                    realExample: "50,000+ tour guides globally could earn 40% more per tour"
                },
                {
                    title: "Multi-Currency Travel Wallet",
                    problem: "Travelers lose 5-10% on currency exchange at airports/hotels",
                    solution: "Load PYUSD once, spend globally. Merchant receives in their local chain, tourist avoids forex fees",
                    metrics: {
                        "Savings": "Save $50-100 on typical $1000 trip",
                        "Convenience": "No ATM hunting, no exchange lines",
                        "Security": "No cash to lose/steal"
                    },
                    realExample: "500M+ international travelers annually spending $1.5T - massive savings opportunity"
                }
            ]
        },
        {
            category: "SaaS & Subscriptions",
            icon: <Globe className="w-6 h-6" />,
            color: "green",
            cases: [
                {
                    title: "Global SaaS Payments",
                    problem: "Stripe unavailable in 60+ countries, decline rates 5-15%, currency conversion fees",
                    solution: "Accept PYUSD subscriptions globally. Customer pays from any chain, auto-renews via state channels",
                    metrics: {
                        "Market Expansion": "Access 60+ previously excluded countries",
                        "Decline Rate": "0.1% vs 10-15% credit card",
                        "Revenue Recovery": "$10K MRR × 10% decline = $1K saved monthly"
                    },
                    realExample: "SaaS companies losing $10B+ annually to failed payments and excluded markets"
                },
                {
                    title: "Usage-Based Billing",
                    problem: "APIs charging per request - can't bill micro amounts via credit card",
                    solution: "Charge $0.001 per API call via state channels, settle on-chain monthly. Enables true usage pricing",
                    metrics: {
                        "Minimum Transaction": "$0.001 vs $0.50 credit card minimum",
                        "Billing Accuracy": "Per-request vs forced tier pricing",
                        "User Savings": "Pay only for what you use"
                    },
                    realExample: "Twilio, OpenAI, AWS alternative billing - better alignment with actual usage"
                },
                {
                    title: "Team Software Licenses",
                    problem: "Enterprise software requires annual contracts + slow invoicing process",
                    solution: "Add/remove team members instantly, pay-as-you-go monthly via PYUSD, automatic seat management",
                    metrics: {
                        "Cash Flow": "Monthly vs annual upfront",
                        "Flexibility": "Scale team up/down instantly",
                        "Admin Time": "Automated vs manual invoicing"
                    },
                    realExample: "Slack/Microsoft Teams competitors - more flexible pricing for SMBs"
                }
            ]
        },
        {
            category: "Gaming & Entertainment",
            icon: <Gamepad2 className="w-6 h-6" />,
            color: "pink",
            cases: [
                {
                    title: "In-Game Purchases",
                    problem: "Mobile game IAP fees are 30% (Apple/Google), cross-platform purchases don't sync",
                    solution: "Direct PYUSD purchases, works across mobile/PC/console, developer keeps 99.5%",
                    metrics: {
                        "Developer Revenue": "Keep 99.5% vs 70%",
                        "Cross-Platform": "Buy once, use everywhere",
                        "Instant Delivery": "No 24-hour App Store delays"
                    },
                    realExample: "Fortnite/Epic fighting Apple - $1.2B annual revenue = $360M saved on fees"
                },
                {
                    title: "Esports Tournament Payouts",
                    problem: "Winners wait months for international wire transfers, lose 5-10% to fees",
                    solution: "Tournament organizer deposits prize pool in escrow, winners get PYUSD instantly after match",
                    metrics: {
                        "Payout Speed": "Instant vs 60-90 days",
                        "Fee Savings": "0.5% vs 5-10% wire fees",
                        "Trust": "Smart contract escrow - can't run away with prize money"
                    },
                    realExample: "League of Legends World Championship - $2M+ prize pool, instant payouts to global teams"
                },
                {
                    title: "Content Creator Tips & Donations",
                    problem: "Twitch/YouTube take 30-50% of tips, PayPal fees are 5%+, chargebacks are common",
                    solution: "Viewers tip streamers directly in PYUSD from any chain, no platform cut, no chargebacks",
                    metrics: {
                        "Creator Earnings": "Keep 99.5% vs 50-70%",
                        "Chargeback Protection": "$0 vs 2-5% of tips lost",
                        "Global Access": "Receive from any country instantly"
                    },
                    realExample: "Twitch processes $1B+ in subs/tips - creators losing $300M-$500M to platform + fees"
                }
            ]
        },
        {
            category: "Social Impact & Non-Profit",
            icon: <Heart className="w-6 h-6" />,
            color: "red",
            cases: [
                {
                    title: "International Charity Donations",
                    problem: "Sending $100 to charity in Africa costs $20+ in fees, takes days to arrive",
                    solution: "Donate PYUSD directly to charity's wallet, arrives instantly, 99.5% reaches beneficiaries",
                    metrics: {
                        "Efficiency": "99.5% reaches cause vs 70-80%",
                        "Transparency": "On-chain tracking of fund usage",
                        "Speed": "Instant vs 5-10 business days"
                    },
                    realExample: "GiveDirectly style direct cash transfers - $100 donation = $99.50 to family vs $75"
                },
                {
                    title: "Disaster Relief Crowdfunding",
                    problem: "GoFundMe takes 2.9% + $0.30, international wire fees add 5%, withdrawal delays",
                    solution: "Smart contract escrow, funds released to verified relief workers instantly, transparent spending",
                    metrics: {
                        "Donation Efficiency": "97% to relief vs 85-90%",
                        "Transparency": "See exactly where each dollar goes",
                        "Speed": "Deploy funds within hours, not days"
                    },
                    realExample: "Hurricane/earthquake relief - $10M raised = $9.7M deployed vs $8.5M traditional"
                },
                {
                    title: "Micro-Lending Platform",
                    problem: "Kiva/traditional micro-loans have 10-20% overhead, currency risk, slow disbursement",
                    solution: "Lend PYUSD directly to entrepreneurs globally, smart contract manages repayment, 1% platform fee",
                    metrics: {
                        "Borrower Cost": "5% APR vs 15-25% traditional",
                        "Lender Returns": "Better returns with lower overhead",
                        "Currency Stability": "PYUSD stable vs local currency volatility"
                    },
                    realExample: "1.7B unbanked people - access to stable currency loans at fair rates"
                }
            ]
        },
        {
            category: "Education & Services",
            icon: <GraduationCap className="w-6 h-6" />,
            color: "yellow",
            cases: [
                {
                    title: "Online Course Marketplace",
                    problem: "Udemy/Coursera take 50% revenue share, instructors wait 30 days for payment",
                    solution: "Students pay in PYUSD, instructor receives instantly, platform takes 2% for hosting only",
                    metrics: {
                        "Instructor Earnings": "Keep 98% vs 50%",
                        "Student Savings": "Courses 30% cheaper with same instructor payout",
                        "Global Access": "Accept students from any country"
                    },
                    realExample: "Udemy does $500M+ annually - instructors could earn double with similar student prices"
                },
                {
                    title: "Tutoring & Coaching Sessions",
                    problem: "Booking platforms charge 20-30%, require minimum pricing, hold payments",
                    solution: "Direct booking with PYUSD, tutor sets own rates, gets paid after each session automatically",
                    metrics: {
                        "Tutor Income": "Keep 99.5% vs 70-80%",
                        "Pricing Flexibility": "Can offer $10 sessions profitably",
                        "Payment Speed": "Immediate vs weekly payouts"
                    },
                    realExample: "60M+ students use online tutoring - tutors earn 40% more per session"
                },
                {
                    title: "Professional Certifications",
                    problem: "Certificate verification costs $50-100, takes weeks, vulnerable to fraud",
                    solution: "Issue NFT certificates for $2, instantly verifiable on-chain, impossible to forge",
                    metrics: {
                        "Issuance Cost": "$2 vs $50-100 traditional",
                        "Verification": "Instant vs 2-4 weeks",
                        "Fraud Prevention": "Cryptographically secure vs paper/PDF"
                    },
                    realExample: "MIT/Stanford issuing blockchain diplomas - scalable to all educational institutions"
                }
            ]
        },
        {
            category: "Real Estate & Rentals",
            icon: <Home className="w-6 h-6" />,
            color: "orange",
            cases: [
                {
                    title: "Vacation Rental Payments",
                    problem: "Airbnb charges hosts 3-5%, guests pay 14% service fee, payment holds for 24 hours after checkin",
                    solution: "Guest pays PYUSD to smart contract escrow, host receives after 24-hour check-in, 1% total fee",
                    metrics: {
                        "Host Savings": "Keep 98% vs 95-97%",
                        "Guest Savings": "Pay 2% vs 14% service fee",
                        "Combined Savings": "$16 saved per $100 booking"
                    },
                    realExample: "$100B+ vacation rental market - $8B+ in fees could be saved"
                },
                {
                    title: "International Student Housing",
                    problem: "Rent deposits from abroad have $50-100 wire fees, currency risk, take 5+ days",
                    solution: "Student pays first/last/deposit in PYUSD instantly, landlord receives same day in their chain",
                    metrics: {
                        "Fee Savings": "$5 vs $100 international wire",
                        "Speed": "Same day vs 5-7 business days",
                        "Currency Stability": "PYUSD stable vs exchange rate fluctuation"
                    },
                    realExample: "6M+ international students - save $100+ each on initial housing payments"
                },
                {
                    title: "Rent Payment Automation",
                    problem: "Manual rent payment each month, late fees common, check processing delays",
                    solution: "Set up auto-pay via state channels, rent paid automatically on 1st of month, never late",
                    metrics: {
                        "Late Fees Avoided": "$0 vs $50-100/year typically",
                        "Landlord Cash Flow": "Guaranteed payment on schedule",
                        "Tenant Convenience": "Set once, auto-pay forever"
                    },
                    realExample: "44M rental units in US - $2B+ in late fees could be eliminated"
                }
            ]
        },
        {
            category: "Food & Local Services",
            icon: <Coffee className="w-6 h-6" />,
            color: "amber",
            cases: [
                {
                    title: "Restaurant QR Code Payments",
                    problem: "Credit card fees 2-3% eat into thin restaurant margins (5-10% profit margin typical)",
                    solution: "Customer scans QR, pays in PYUSD, restaurant saves 2% instantly. $50 meal = $1 saved",
                    metrics: {
                        "Margin Improvement": "0.5% fee vs 2.5% CC fees = 2% back",
                        "Annual Savings": "$500K revenue = $10K saved vs CC",
                        "No Equipment": "QR code vs $500 POS terminal + monthly fees"
                    },
                    realExample: "1M+ restaurants - average saves $5K-15K annually on processing fees"
                },
                {
                    title: "Food Delivery Direct to Restaurant",
                    problem: "DoorDash/UberEats charge 20-30% commission, killing restaurant margins",
                    solution: "Restaurant owns delivery system, customer pays PYUSD directly, driver paid from same transaction",
                    metrics: {
                        "Restaurant Revenue": "Keep 95% vs 70-80%",
                        "Customer Savings": "10-15% lower prices or same price to restaurant",
                        "Driver Pay": "Can pay drivers more from saved commission"
                    },
                    realExample: "Food delivery $150B market - restaurants losing $30B-45B to platform fees"
                },
                {
                    title: "Farmers Market Digital Payments",
                    problem: "Cash-only vendors lose customers, Square charges 2.6% + $0.10",
                    solution: "Farmer displays QR code, customers pay PYUSD from any wallet, 0.5% fee",
                    metrics: {
                        "Fee Savings": "0.5% vs 2.6% = 2.1% margin improvement",
                        "Sales Increase": "Accept non-cash customers (30%+ of shoppers)",
                        "No Hardware": "Phone + printed QR code vs $50+ card reader"
                    },
                    realExample: "8,000+ farmers markets in US - vendors keep more, accept more payment types"
                }
            ]
        },
        {
            category: "Supply Chain & B2B",
            icon: <Truck className="w-6 h-6" />,
            color: "slate",
            cases: [
                {
                    title: "International B2B Payments",
                    problem: "Wire transfers cost $25-50, take 3-5 days, multiple intermediary bank fees",
                    solution: "Pay supplier in China PYUSD instantly, they receive same day on their preferred chain",
                    metrics: {
                        "Speed": "Minutes vs 3-5 business days",
                        "Cost": "$2 vs $25-50 per wire",
                        "Predictability": "No intermediary bank surprises"
                    },
                    realExample: "Global trade $25T annually - billions wasted on slow, expensive settlements"
                },
                {
                    title: "Invoice Factoring Alternative",
                    problem: "Suppliers need cash now, banks charge 15-25% APR for invoice factoring",
                    solution: "Smart contract escrow - buyer deposits PYUSD, supplier can draw early at 5% discount",
                    metrics: {
                        "Supplier Cost": "5% early vs 15-25% factoring",
                        "Buyer Benefit": "Earn 5% yield for early payment",
                        "Automation": "No bank approval process"
                    },
                    realExample: "$3T invoice factoring market - 60-70% cost reduction for businesses"
                },
                {
                    title: "Logistics Payment on Delivery",
                    problem: "Truckers/freight carriers wait 30-60 days for payment after delivery",
                    solution: "IoT sensor confirms delivery, smart contract releases PYUSD automatically to carrier",
                    metrics: {
                        "Payment Speed": "Same day vs 30-60 days",
                        "Cash Flow": "Carriers can reinvest immediately",
                        "Dispute Reduction": "Automated proof of delivery"
                    },
                    realExample: "Trucking industry - $800B annually - solving cash flow crisis for small carriers"
                }
            ]
        }
    ];

    const categories = ['all', ...new Set(useCases.map(uc => uc.category))];
    const filteredUseCases = selectedCategory === 'all'
        ? useCases
        : useCases.filter(uc => uc.category === selectedCategory);

    const colorMap: { [color: string]: { bg: string, border: string, text: string, badge: string } } = {
        blue: { bg: 'from-blue-900/40 to-blue-800/40', border: 'border-blue-500/40', text: 'text-blue-400', badge: 'bg-blue-500/20 border-blue-500/40' },
        purple: { bg: 'from-purple-900/40 to-purple-800/40', border: 'border-purple-500/40', text: 'text-purple-400', badge: 'bg-purple-500/20 border-purple-500/40' },
        cyan: { bg: 'from-cyan-900/40 to-cyan-800/40', border: 'border-cyan-500/40', text: 'text-cyan-400', badge: 'bg-cyan-500/20 border-cyan-500/40' },
        green: { bg: 'from-green-900/40 to-green-800/40', border: 'border-green-500/40', text: 'text-green-400', badge: 'bg-green-500/20 border-green-500/40' },
        pink: { bg: 'from-pink-900/40 to-pink-800/40', border: 'border-pink-500/40', text: 'text-pink-400', badge: 'bg-pink-500/20 border-pink-500/40' },
        red: { bg: 'from-red-900/40 to-red-800/40', border: 'border-red-500/40', text: 'text-red-400', badge: 'bg-red-500/20 border-red-500/40' },
        yellow: { bg: 'from-yellow-900/40 to-yellow-800/40', border: 'border-yellow-500/40', text: 'text-yellow-400', badge: 'bg-yellow-500/20 border-yellow-500/40' },
        orange: { bg: 'from-orange-900/40 to-orange-800/40', border: 'border-orange-500/40', text: 'text-orange-400', badge: 'bg-orange-500/20 border-orange-500/40' },
        amber: { bg: 'from-amber-900/40 to-amber-800/40', border: 'border-amber-500/40', text: 'text-amber-400', badge: 'bg-amber-500/20 border-amber-500/40' },
        slate: { bg: 'from-slate-900/40 to-slate-800/40', border: 'border-slate-500/40', text: 'text-slate-400', badge: 'bg-slate-500/20 border-slate-500/40' }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950 text-white p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Real-World Use Cases
                    </h1>
                    <p className="text-xl text-slate-300 mb-2">PYUSD Cross-Chain Payment Gateway</p>
                    <p className="text-slate-400">27 practical applications across 9 industries</p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3 mb-12 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all ${selectedCategory === cat
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-700'
                                }`}
                        >
                            {cat === 'all' ? '🌐 All Industries' : cat}
                        </button>
                    ))}
                </div>

                {/* Stats Overview */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-xl p-6 border border-blue-500/30">
                        <div className="text-3xl font-bold text-blue-400 mb-2">$50B+</div>
                        <div className="text-slate-300">Annual Fee Savings Potential</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-900/40 to-green-800/40 rounded-xl p-6 border border-green-500/30">
                        <div className="text-3xl font-bold text-green-400 mb-2">99.5%</div>
                        <div className="text-slate-300">Revenue Kept by Merchants</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 rounded-xl p-6 border border-purple-500/30">
                        <div className="text-3xl font-bold text-purple-400 mb-2">Instant</div>
                        <div className="text-slate-300">Settlement Time</div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-900/40 to-pink-800/40 rounded-xl p-6 border border-pink-500/30">
                        <div className="text-3xl font-bold text-pink-400 mb-2">190+</div>
                        <div className="text-slate-300">Countries Accessible</div>
                    </div>
                </div>

                {/* Use Cases */}
                <div className="space-y-8">
                    {filteredUseCases.map((category, catIdx) => {
                        const colors = colorMap[category.color];
                        return (
                            <div key={catIdx} className={`bg-gradient-to-br ${colors.bg} rounded-2xl p-8 border ${colors.border}`}>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`p-3 bg-slate-900/50 rounded-xl ${colors.text}`}>
                                        {category.icon}
                                    </div>
                                    <h2 className="text-3xl font-bold">{category.category}</h2>
                                    <span className={`ml-auto px-4 py-2 ${colors.badge} border rounded-full text-sm font-semibold`}>
                                        {category.cases.length} use cases
                                    </span>
                                </div>

                                <div className="grid md:grid-cols-1 gap-6">
                                    {category.cases.map((useCase, idx) => (
                                        <div key={idx} className="bg-slate-900/70 rounded-xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all">
                                            <h3 className={`text-2xl font-bold mb-3 ${colors.text}`}>
                                                {useCase.title}
                                            </h3>

                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <XCircle className="w-5 h-5 text-red-400" />
                                                        <span className="font-semibold text-red-300">Problem:</span>
                                                    </div>
                                                    <p className="text-slate-300 pl-7">{useCase.problem}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <CheckCircle className="w-5 h-5 text-green-400" />
                                                        <span className="font-semibold text-green-300">Solution:</span>
                                                    </div>
                                                    <p className="text-slate-300 pl-7">{useCase.solution}</p>
                                                </div>

                                                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                                                    <div className="font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                                                        <Zap className="w-5 h-5" />
                                                        Key Metrics:
                                                    </div>
                                                    <div className="grid md:grid-cols-3 gap-4">
                                                        {Object.entries(useCase.metrics).map(([key, value], i) => (
                                                            <div key={i}>
                                                                <div className="text-xs text-slate-400 mb-1">{key}</div>
                                                                <div className="font-bold text-slate-200">{value}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30">
                                                    <div className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                                                        <Globe className="w-5 h-5" />
                                                        Real-World Impact:
                                                    </div>
                                                    <p className="text-slate-300 text-sm">{useCase.realExample}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Implementation Priority */}
                <div className="mt-12 bg-gradient-to-r from-yellow-900/30 to-amber-900/30 border border-yellow-500/30 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-6 text-yellow-400">🎯 Implementation Priority for Hackathon</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-slate-900/50 rounded-xl p-6 border-2 border-green-500/50">
                            <div className="text-2xl font-bold text-green-400 mb-3">🥇 Highest Impact</div>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>International Freelance</strong>
                                        <div className="text-sm text-slate-400">$760M in fees to save, clear pain point</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>E-Commerce Marketplace</strong>
                                        <div className="text-sm text-slate-400">Massive TAM, easy to demo</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Restaurant QR Payments</strong>
                                        <div className="text-sm text-slate-400">Simple UX, immediate benefit</div>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-slate-900/50 rounded-xl p-6 border-2 border-blue-500/50">
                            <div className="text-2xl font-bold text-blue-400 mb-3">⚡ Easiest to Build</div>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <Zap className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Digital Goods Store</strong>
                                        <div className="text-sm text-slate-400">Simple checkout flow, instant delivery</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Zap className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Content Creator Tips</strong>
                                        <div className="text-sm text-slate-400">One-click payment widget</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Zap className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Coffee Shop QR</strong>
                                        <div className="text-sm text-slate-400">QR code + payment = done</div>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-slate-900/50 rounded-xl p-6 border-2 border-purple-500/50">
                            <div className="text-2xl font-bold text-purple-400 mb-3">🚀 Best for Demo</div>
                            <ul className="space-y-2 text-slate-300">
                                <li className="flex items-start gap-2">
                                    <Sparkles className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Travel Booking</strong>
                                        <div className="text-sm text-slate-400">Visual, relatable use case</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Sparkles className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Gig Worker Payout</strong>
                                        <div className="text-sm text-slate-400">Before/after comparison dramatic</div>
                                    </div>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Sparkles className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <strong>Split Restaurant Bill</strong>
                                        <div className="text-sm text-slate-400">Social, everyone understands it</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Market Opportunity */}
                <div className="mt-12 bg-slate-800 rounded-2xl p-8 border border-slate-700">
                    <h2 className="text-3xl font-bold mb-6">💰 Market Opportunity by Vertical</h2>
                    <div className="space-y-4">
                        {[
                            { vertical: "E-Commerce", tam: "$5.7T", fees: "$171B", adoption: "High", difficulty: "Medium" },
                            { vertical: "Freelance Platforms", tam: "$455B", fees: "$91B", adoption: "Very High", difficulty: "Low" },
                            { vertical: "Food Delivery", tam: "$150B", fees: "$30B", adoption: "High", difficulty: "Medium" },
                            { vertical: "Gaming/In-App", tam: "$200B", fees: "$60B", adoption: "Very High", difficulty: "Low" },
                            { vertical: "Travel Booking", tam: "$1.4T", fees: "$280B", adoption: "Medium", difficulty: "High" },
                            { vertical: "B2B Payments", tam: "$125T", fees: "$1.2T", adoption: "Low", difficulty: "Very High" },
                            { vertical: "Remittances", tam: "$700B", fees: "$42B", adoption: "Medium", difficulty: "Medium" },
                            { vertical: "SaaS Subscriptions", tam: "$200B", fees: "$6B", adoption: "High", difficulty: "Low" }
                        ].map((row, idx) => (
                            <div key={idx} className="grid grid-cols-5 gap-4 items-center p-4 bg-slate-900/50 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-all">
                                <div className="font-bold text-white">{row.vertical}</div>
                                <div className="text-slate-300">
                                    <div className="text-xs text-slate-500">Total Market</div>
                                    <div className="font-semibold">{row.tam}</div>
                                </div>
                                <div className="text-slate-300">
                                    <div className="text-xs text-slate-500">Annual Fees</div>
                                    <div className="font-semibold text-red-400">{row.fees}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Adoption</div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${row.adoption === 'Very High' ? 'bg-green-500/20 text-green-400 border border-green-500/40' :
                                        row.adoption === 'High' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' :
                                            row.adoption === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40' :
                                                'bg-red-500/20 text-red-400 border border-red-500/40'
                                        }`}>
                                        {row.adoption}
                                    </span>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Difficulty</div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${row.difficulty === 'Low' ? 'bg-green-500/20 text-green-400 border border-green-500/40' :
                                        row.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40' :
                                            row.difficulty === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' :
                                                'bg-red-500/20 text-red-400 border border-red-500/40'
                                        }`}>
                                        {row.difficulty}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                        <p className="text-green-300 text-sm">
                            <strong>💡 Sweet Spot:</strong> Target verticals with High/Very High crypto adoption + Low/Medium implementation difficulty = Freelance, Gaming, SaaS
                        </p>
                    </div>
                </div>

                {/* Competitive Advantages */}
                <div className="mt-12 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-6 text-purple-400">🛡️ Why PYUSD Gateway Wins</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white">vs Traditional Payments</h3>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">95% Lower Fees</div>
                                        <div className="text-sm text-slate-400">0.5% vs 2.9% + $0.30</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">Instant Settlement</div>
                                        <div className="text-sm text-slate-400">Seconds vs 2-7 days</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">No Chargebacks</div>
                                        <div className="text-sm text-slate-400">Blockchain finality vs 1-2% loss rate</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">Global by Default</div>
                                        <div className="text-sm text-slate-400">190+ countries vs regional restrictions</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white">vs Crypto Payment Gateways</h3>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">Stablecoin Focus</div>
                                        <div className="text-sm text-slate-400">No volatility vs BTC/ETH price risk</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">State Channel Scaling</div>
                                        <div className="text-sm text-slate-400">Instant + cheap vs waiting for confirmations</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">Cross-Chain Native</div>
                                        <div className="text-sm text-slate-400">Any chain via Lit vs single chain lock-in</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                                    <div>
                                        <div className="font-semibold text-white">PayPal Brand Trust</div>
                                        <div className="text-sm text-slate-400">PYUSD backed by PayPal vs unknown stablecoins</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-12 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12">
                    <h2 className="text-4xl font-bold mb-4">Ready to Build?</h2>
                    <p className="text-xl text-blue-100 mb-6">
                        Pick your favorite use case and start building the future of payments
                    </p>
                    <div className="flex justify-center gap-4 flex-wrap">
                        <div className="bg-white/10 backdrop-blur rounded-lg px-6 py-3 border border-white/20">
                            <div className="text-sm text-blue-200">Potential Market</div>
                            <div className="text-2xl font-bold">$130T+</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur rounded-lg px-6 py-3 border border-white/20">
                            <div className="text-sm text-blue-200">Fee Savings</div>
                            <div className="text-2xl font-bold">$1.5T+</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur rounded-lg px-6 py-3 border border-white/20">
                            <div className="text-sm text-blue-200">Users Impacted</div>
                            <div className="text-2xl font-bold">1B+</div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center text-slate-500 text-sm">
                    <p>💡 Each use case is ready for immediate implementation - choose based on your interests and target market</p>
                </div>
            </div>
        </div>
    );
};

export default UseCases;