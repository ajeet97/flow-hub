import React, { useState } from 'react';
import { ArrowRight, Lock, Zap, Shield, Globe, Wallet, CheckCircle, XCircle } from 'lucide-react';

const ArchitectureDiagram = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            PYUSD Cross-Chain Payment Gateway
          </h1>
          <p className="text-xl text-blue-200">Instant, Low-Cost Merchant Payments Across Multiple Chains</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {['overview', 'architecture', 'contracts', 'features', 'demo'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-slate-800 rounded-xl p-8 border border-blue-500/30">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Globe className="text-blue-400" />
                Project Overview
              </h2>
              <div className="space-y-4 text-lg text-slate-300">
                <p>
                  A decentralized payment gateway that enables merchants to accept PYUSD payments across multiple blockchain networks with instant settlement using state channels and cross-chain signing.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-slate-900 p-6 rounded-lg border border-blue-500/20">
                    <h3 className="text-xl font-bold text-blue-400 mb-3">For Merchants</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Accept payments on any supported chain</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Instant settlement with no chargebacks</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Sub-cent transaction fees</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Easy integration via API/SDK</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-lg border border-purple-500/20">
                    <h3 className="text-xl font-bold text-purple-400 mb-3">For Customers</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Pay from any chain you hold PYUSD on</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>No need to bridge tokens manually</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Privacy-preserving payments</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                        <span>Fast checkout experience</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-8 border border-blue-400/30">
              <h3 className="text-2xl font-bold mb-4">Key Technologies</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-slate-900/80 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">💵</div>
                  <div className="font-bold">PYUSD</div>
                  <div className="text-sm text-slate-400">PayPal Stablecoin</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="font-bold">Yellow Network</div>
                  <div className="text-sm text-slate-400">State Channels</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">🔐</div>
                  <div className="font-bold">Lit Protocol</div>
                  <div className="text-sm text-slate-400">Cross-Chain Signing</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">📊</div>
                  <div className="font-bold">Pyth Network</div>
                  <div className="text-sm text-slate-400">Price Feeds</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="bg-slate-800 rounded-xl p-8 border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-8">System Architecture</h2>
            
            <div className="space-y-8">
              <div className="bg-slate-900 p-6 rounded-lg border-2 border-green-500/30">
                <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                  <Wallet className="w-6 h-6" />
                  Layer 1: Customer Payment Flow
                </h3>
                <div className="space-y-3 text-slate-300">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500/20 px-3 py-1 rounded text-green-400 font-mono">1</div>
                    <span>Customer initiates payment with PYUSD on their native chain (e.g., Ethereum, Polygon, Arbitrum)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500/20 px-3 py-1 rounded text-green-400 font-mono">2</div>
                    <span>Gateway opens state channel via Yellow Network for instant off-chain settlement</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500/20 px-3 py-1 rounded text-green-400 font-mono">3</div>
                    <span>Lit Protocol signs the payment authorization across chains</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-6 rounded-lg border-2 border-blue-500/30">
                <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  Layer 2: State Channel Settlement
                </h3>
                <div className="space-y-3 text-slate-300">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500/20 px-3 py-1 rounded text-blue-400 font-mono">4</div>
                    <span>Payment is validated and settled instantly off-chain (sub-second)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500/20 px-3 py-1 rounded text-blue-400 font-mono">5</div>
                    <span>Merchant receives confirmation and can release goods/services immediately</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500/20 px-3 py-1 rounded text-blue-400 font-mono">6</div>
                    <span>State channel batches multiple payments for efficient on-chain settlement</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-6 rounded-lg border-2 border-purple-500/30">
                <h3 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Layer 3: On-Chain Settlement & Security
                </h3>
                <div className="space-y-3 text-slate-300">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 px-3 py-1 rounded text-purple-400 font-mono">7</div>
                    <span>Periodic batch settlement to merchant's preferred chain via smart contracts</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 px-3 py-1 rounded text-purple-400 font-mono">8</div>
                    <span>Escrow contracts hold funds during dispute window</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 px-3 py-1 rounded text-purple-400 font-mono">9</div>
                    <span>Merchant withdraws to their wallet or converts to fiat</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-900/30 to-red-900/30 p-6 rounded-lg border border-orange-500/30">
                <h3 className="text-xl font-bold text-orange-400 mb-4">Cross-Chain Flow Diagram</h3>
                <div className="font-mono text-sm bg-slate-950 p-4 rounded overflow-x-auto">
                  <pre className="text-slate-300">{`
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Customer   │         │   Gateway    │         │   Merchant   │
│  (Any Chain) │         │ State Channel│         │ (Any Chain)  │
└──────┬───────┘         └──────┬───────┘         └──────┬───────┘
       │                        │                        │
       │ 1. Pay PYUSD           │                        │
       ├───────────────────────>│                        │
       │                        │                        │
       │ 2. Lit PKP Signs       │                        │
       │    Cross-Chain TX      │                        │
       │<───────────────────────┤                        │
       │                        │                        │
       │                        │ 3. Instant Settlement  │
       │                        ├───────────────────────>│
       │                        │                        │
       │ 4. Confirmation        │ 5. Merchant Confirms   │
       │<───────────────────────┤<───────────────────────┤
       │                        │                        │
       │                        │ 6. Batch On-Chain      │
       │                        │    Settlement (Later)  │
       │                        ├───────────────────────>│
                  `}</pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contracts' && (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-8 border border-blue-500/30">
              <h2 className="text-3xl font-bold mb-6">Smart Contract Architecture</h2>
              
              <div className="space-y-6">
                <div className="bg-slate-900 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-blue-400 mb-3">1. PaymentGateway.sol (Core Contract)</h3>
                  <div className="bg-slate-950 p-4 rounded font-mono text-sm text-slate-300 overflow-x-auto">
                    <pre>{`// Main entry point for payments
contract PaymentGateway {
    struct Payment {
        address customer;
        address merchant;
        uint256 amount;
        uint256 chainId;
        bytes32 stateChannelId;
        PaymentStatus status;
        uint256 timestamp;
    }
    
    // Accept payment and open state channel
    function initiatePayment(
        address merchant,
        uint256 amount,
        bytes calldata litSignature
    ) external returns (bytes32 paymentId);
    
    // Settle from state channel
    function settlePayment(
        bytes32 paymentId,
        bytes calldata channelProof
    ) external;
    
    // Emergency channel close
    function disputePayment(
        bytes32 paymentId,
        bytes calldata fraudProof
    ) external;
}`}</pre>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-purple-400 mb-3">2. MerchantRegistry.sol</h3>
                  <div className="bg-slate-950 p-4 rounded font-mono text-sm text-slate-300 overflow-x-auto">
                    <pre>{`// Merchant onboarding and management
contract MerchantRegistry {
    struct Merchant {
        address wallet;
        string businessName;
        uint256[] supportedChains;
        uint256 settlementThreshold;
        bool isActive;
    }
    
    function registerMerchant(
        string calldata businessName,
        uint256[] calldata chains
    ) external returns (uint256 merchantId);
    
    function updateSettlementPreferences(
        uint256 chainId,
        uint256 threshold
    ) external;
    
    function withdrawFunds(
        uint256 amount,
        uint256 destinationChain
    ) external;
}`}</pre>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-green-400 mb-3">3. StateChannelManager.sol</h3>
                  <div className="bg-slate-950 p-4 rounded font-mono text-sm text-slate-300 overflow-x-auto">
                    <pre>{`// Integration with Yellow Network state channels
contract StateChannelManager {
    // Open channel for instant settlement
    function openChannel(
        address participant1,
        address participant2,
        uint256 deposit
    ) external returns (bytes32 channelId);
    
    // Update channel state (off-chain signed)
    function updateChannelState(
        bytes32 channelId,
        uint256 newBalance1,
        uint256 newBalance2,
        bytes calldata signatures
    ) external;
    
    // Close channel and settle on-chain
    function closeChannel(
        bytes32 channelId,
        bytes calldata finalState
    ) external;
    
    // Challenge fraudulent close
    function challengeClose(
        bytes32 channelId,
        bytes calldata newerState
    ) external;
}`}</pre>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-orange-400 mb-3">4. CrossChainBridge.sol</h3>
                  <div className="bg-slate-950 p-4 rounded font-mono text-sm text-slate-300 overflow-x-auto">
                    <pre>{`// Lit Protocol integration for cross-chain ops
contract CrossChainBridge {
    // Lit PKP for signing
    address public litPKP;
    
    function executeXChainPayment(
        uint256 sourceChain,
        uint256 destChain,
        address recipient,
        uint256 amount,
        bytes calldata litSignature
    ) external;
    
    function verifyXChainProof(
        bytes32 txHash,
        uint256 sourceChain,
        bytes calldata proof
    ) external view returns (bool);
}`}</pre>
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-cyan-400 mb-3">5. PriceOracle.sol</h3>
                  <div className="bg-slate-950 p-4 rounded font-mono text-sm text-slate-300 overflow-x-auto">
                    <pre>{`// Pyth Network integration for fiat conversion
contract PriceOracle {
    IPyth public pyth;
    
    function getUSDPrice(
        bytes32 priceId
    ) external view returns (uint256);
    
    function convertToFiat(
        uint256 pyusdAmount,
        string calldata currency
    ) external view returns (uint256);
}`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-blue-500/30">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Core Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Instant Settlement</div>
                    <div className="text-sm text-slate-400">Sub-second payment confirmation using state channels</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Multi-Chain Support</div>
                    <div className="text-sm text-slate-400">Ethereum, Polygon, Arbitrum, Optimism, Base</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Low Fees</div>
                    <div className="text-sm text-slate-400">Pay cents instead of dollars per transaction</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Non-Custodial</div>
                    <div className="text-sm text-slate-400">Merchants maintain full control of funds</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Batch Settlement</div>
                    <div className="text-sm text-slate-400">Efficient on-chain settlement of multiple payments</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Advanced Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Dispute Resolution</div>
                    <div className="text-sm text-slate-400">On-chain arbitration for payment disputes</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Refund System</div>
                    <div className="text-sm text-slate-400">Merchants can issue partial or full refunds</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Subscription Payments</div>
                    <div className="text-sm text-slate-400">Recurring payments via delegated signing</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Analytics Dashboard</div>
                    <div className="text-sm text-slate-400">Real-time payment tracking and reporting</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-bold">Fiat Off-Ramp</div>
                    <div className="text-sm text-slate-400">Convert PYUSD to fiat using Pyth price feeds</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-xl p-6 border border-green-500/30 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Developer Integration</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <h4 className="font-bold text-lg mb-3">SDK Features</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• JavaScript/TypeScript SDK</li>
                    <li>• React component library</li>
                    <li>• Webhook support for payment events</li>
                    <li>• REST API for backend integration</li>
                    <li>• WooCommerce, Shopify plugins</li>
                  </ul>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <h4 className="font-bold text-lg mb-3">Example Integration</h4>
                  <div className="bg-slate-950 p-3 rounded font-mono text-xs text-slate-300 overflow-x-auto">
                    <pre>{`import { PyUSDGateway } from 'pyusd-gateway';

const gateway = new PyUSDGateway({
  merchantId: 'your_merchant_id'
});

// Create payment
const payment = await gateway.createPayment({
  amount: 100, // $100 PYUSD
  description: 'Product purchase'
});

// Listen for confirmation
payment.on('confirmed', (tx) => {
  console.log('Payment received!', tx);
});`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'demo' && (
          <div className="bg-slate-800 rounded-xl p-8 border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-6">Implementation Roadmap</h2>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 p-6 rounded-lg border border-cyan-500/30">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Phase 1: Core Infrastructure (Week 1)</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    Deploy PaymentGateway and MerchantRegistry contracts
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    Integrate PYUSD token contracts on testnet
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    Set up Lit Protocol PKP for cross-chain signing
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    Basic merchant dashboard UI
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 p-6 rounded-lg border border-pink-500/30">
                <h3 className="text-xl font-bold text-pink-400 mb-4">Phase 2: State Channels (Week 2)</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    Integrate Yellow Network state channel protocol
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    Implement StateChannelManager contract
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    Off-chain payment confirmation system
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    Dispute resolution mechanism
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-orange-900/40 to-red-900/40 p-6 rounded-lg border border-orange-500/30">
                <h3 className="text-xl font-bold text-orange-400 mb-4">Phase 3: Cross-Chain & Polish (Week 3)</h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Deploy on multiple chains (Ethereum, Polygon, Arbitrum)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Integrate Pyth Network for price feeds
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Build customer checkout widget
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Create demo video and documentation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Deploy live demo with test merchants
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900 p-6 rounded-lg border border-green-500/30">
                <h3 className="text-xl font-bold text-green-400 mb-4">Hackathon Deliverables</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="font-bold text-blue-400">Smart Contracts</div>
                    <ul className="text-sm text-slate-300 space-y-1">
                      <li>✓ PaymentGateway.sol (fully tested)</li>
                      <li>✓ MerchantRegistry.sol</li>
                      <li>✓ StateChannelManager.sol</li>
                      <li>✓ CrossChainBridge.sol</li>
                      <li>✓ PriceOracle.sol</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="font-bold text-purple-400">Frontend & Demo</div>
                    <ul className="text-sm text-slate-300 space-y-1">
                      <li>✓ Merchant dashboard (React)</li>
                      <li>✓ Payment checkout widget</li>
                      <li>✓ Live demo on testnet</li>
                      <li>✓ Video walkthrough (3 min)</li>
                      <li>✓ GitHub repo with docs</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-900/30 to-amber-900/30 p-6 rounded-lg border border-yellow-500/30">
                <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Prize Eligibility Checklist
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold mb-3">PayPal/PYUSD Track</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Core functionality uses PYUSD token</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Real-world merchant use case</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Multi-chain payment support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Bridges crypto to commerce</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-3">Yellow Network Track</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>State channel implementation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Instant off-chain settlement</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Batch on-chain finalization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Comments on ERC-7824</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-3">Lit Protocol Track</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>PKP for cross-chain signing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Decentralized key management</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Chain abstraction layer</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Programmable signing logic</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-3">Pyth Network Track</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Real-time price feed integration</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Fiat conversion rates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Pull oracle design</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span>Price volatility protection</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>Built for ETHGlobal ETHOnline 2025 • Stack: PYUSD + Yellow Network + Lit Protocol + Pyth Network</p>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;