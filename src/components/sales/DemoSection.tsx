import React, { useState } from 'react';
import { ArrowLeft, Crown, Rocket, Eye, Brain, TrendingUp, Users, Zap, Lock, Play, Pause, Shield } from 'lucide-react';
import InsiderHeatmap from '../dashboard/InsiderHeatmap';
import AIInsights from '../dashboard/AIInsights';
import InteractiveInvestmentChart from '../InteractiveInvestmentChart';

interface DemoSectionProps {
  onUpgrade: (tier: string) => void;
  onBackToSales: () => void;
}

const DemoSection: React.FC<DemoSectionProps> = ({ onUpgrade, onBackToSales }) => {
  const [currentDemo, setCurrentDemo] = useState<'heatmap' | 'ai' | 'simulator' | 'overview'>('overview');
  const [demoStep, setDemoStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const demoSteps = [
    {
      id: 'overview',
      title: 'Platform Overview',
      description: 'See the complete OmniInvest dashboard with live data',
      component: 'overview'
    },
    {
      id: 'heatmap',
      title: 'Insider Trading Heatmap',
      description: 'Watch real-time insider trades from politicians and billionaires',
      component: 'heatmap'
    },
    {
      id: 'ai',
      title: 'AI-Powered Predictions',
      description: 'Experience our AI analyzing market patterns with 94.7% accuracy',
      component: 'ai'
    },
    {
      id: 'simulator',
      title: 'Portfolio Simulator',
      description: 'See how you would have performed following elite investors',
      component: 'simulator'
    }
  ];

  const startGuidedDemo = () => {
    setIsPlaying(true);
    setDemoStep(1);
    setCurrentDemo('heatmap');
    
    // Auto-advance through demo steps
    const interval = setInterval(() => {
      setDemoStep(prev => {
        if (prev >= 4) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        
        const nextStep = prev + 1;
        const nextDemo = demoSteps[nextStep - 1];
        setCurrentDemo(nextDemo.id as any);
        return nextStep;
      });
    }, 8000); // 8 seconds per step
  };

  const renderDemoContent = () => {
    switch (currentDemo) {
      case 'heatmap':
        return (
          <div className="space-y-4">
            <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4 mb-4">
              <h4 className="text-lg font-bold text-blue-400 mb-2">🔥 DEMO LIMITATION: This is simulated data</h4>
              <p className="text-blue-300/80">
                <span className="text-red-400 font-bold">DEMO ONLY:</span> Real version shows actual trades from Nancy Pelosi, Elon Musk, and 2,000+ others 
                within minutes of SEC disclosure. <span className="text-yellow-400 font-semibold">Upgrade for live insider intelligence!</span>
              </p>
            </div>
            <InsiderHeatmap />
          </div>
        );
      
      case 'ai':
        return (
          <div className="space-y-4">
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4 mb-4">
              <h4 className="text-lg font-bold text-purple-400 mb-2">🤖 DEMO LIMITATION: AI predictions are simulated</h4>
              <p className="text-purple-300/80">
                <span className="text-red-400 font-bold">DEMO ONLY:</span> Real AI predicted Tesla's 45% gain, warned of March 2022 crash, 
                and maintains 94.7% accuracy. <span className="text-yellow-400 font-semibold">Upgrade for live AI predictions!</span>
              </p>
            </div>
            <AIInsights />
          </div>
        );
      
      case 'simulator':
        return (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-4 mb-4">
              <h4 className="text-lg font-bold text-green-400 mb-2">📈 DEMO LIMITATION: Portfolio simulation is limited</h4>
              <p className="text-green-300/80">
                <span className="text-red-400 font-bold">DEMO ONLY:</span> Real version lets you backtest following ANY of 2,000+ insiders. 
                Pelosi: +28%, Buffett: +22%, Musk: +35%. <span className="text-yellow-400 font-semibold">Upgrade to simulate any strategy!</span>
              </p>
            </div>
            <InteractiveInvestmentChart />
          </div>
        );
      
      default:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4 font-orbitron">Live Insider Activity</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Elon Musk', action: 'BUY', symbol: 'TSLA', amount: '$2.5M', time: '2h ago', confidence: 95 },
                    { name: 'Nancy Pelosi', action: 'BUY', symbol: 'NVDA', amount: '$1.8M', time: '4h ago', confidence: 87 },
                    { name: 'Warren Buffett', action: 'SELL', symbol: 'AAPL', amount: '$5.2M', time: '6h ago', confidence: 92 }
                  ].map((trade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{trade.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <div>
                          <div className="text-white font-medium">{trade.name}</div>
                          <div className="text-xs text-gray-400">{trade.symbol} • {trade.time}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold ${trade.action === 'BUY' ? 'text-green-400' : 'text-red-400'}`}>
                          {trade.action}
                        </div>
                        <div className="text-xs text-gray-400">{trade.amount}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4 font-orbitron">AI Predictions</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-500/10 rounded-lg border border-green-400/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-400">NVDA Price Target</span>
                      <span className="text-green-400 font-bold">94% confidence</span>
                    </div>
                    <p className="text-sm text-green-300/80">AI predicts $950 target in 3 weeks based on insider patterns</p>
                  </div>
                  
                  <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-400/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-400">Sector Rotation Alert</span>
                      <span className="text-blue-400 font-bold">87% confidence</span>
                    </div>
                    <p className="text-sm text-blue-300/80">Tech to energy rotation predicted within 4 weeks</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4 font-orbitron">Portfolio Performance</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-green-400 font-orbitron">+34.8%</div>
                    <div className="text-sm text-gray-400">Following Elon</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400 font-orbitron">+28.2%</div>
                    <div className="text-sm text-gray-400">Following Pelosi</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400 font-orbitron">+22.1%</div>
                    <div className="text-sm text-gray-400">Following Buffett</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-gray-400 font-orbitron">+6.8%</div>
                    <div className="text-sm text-gray-400">S&P 500</div>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4 font-orbitron">Features Showcase</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'Real-time Tracking', status: 'active' },
                    { name: 'AI Predictions', status: 'active' },
                    { name: 'Portfolio Simulator', status: 'active' },
                    { name: 'Risk Analysis', status: 'premium' },
                    { name: 'Quantum AI', status: 'premium' },
                    { name: 'Global Intelligence', status: 'premium' }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-white/5 rounded">
                      {feature.status === 'active' ? (
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-yellow-400" />
                      )}
                      <span className={`text-sm ${feature.status === 'active' ? 'text-cyan-100' : 'text-yellow-400'}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
      {/* Demo Header */}
      <div className="glass-effect border-b border-cyan-500/30 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToSales}
              className="flex items-center space-x-2 px-4 py-2 futuristic-button rounded-lg text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Sales Page</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-cyan-400 font-orbitron">OmniInvest Demo</h1>
                <p className="text-xs text-cyan-300 -mt-1">Interactive Platform Preview</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-400/30">
              🎯 DEMO MODE
            </div>
            <button
              onClick={() => onUpgrade('wealth-architect')}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Upgrade Now - 75% OFF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Demo Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Interactive Demo Experience</h2>
            <div className="flex items-center space-x-4">
              <button
                onClick={startGuidedDemo}
                disabled={isPlaying}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Auto Demo Running...' : 'Start Guided Tour'}</span>
              </button>
            </div>
          </div>

          <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
            {demoSteps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentDemo(step.id as any)}
                className={`flex-1 flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  currentDemo === step.id
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  currentDemo === step.id ? 'bg-cyan-400 text-black' : 'bg-gray-600 text-white'
                }`}>
                  {index + 1}
                </div>
                <span>{step.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Demo Content */}
        <div className="space-y-6">
          {renderDemoContent()}
        </div>

        {/* Upgrade Prompts */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass-effect rounded-xl border border-blue-400/30 p-6 text-center">
            <Eye className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">Market Navigator</h3>
            <p className="text-gray-300 mb-4">Perfect for serious individual investors</p>
            <div className="text-3xl font-bold text-cyan-400 mb-2 font-orbitron">$99</div>
            <div className="text-sm text-gray-400 mb-4">Lifetime • Save $249</div>
            <button
              onClick={() => onUpgrade('market-navigator')}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Get Lifetime Access
            </button>
          </div>

          <div className="glass-effect rounded-xl border border-purple-400/30 p-6 text-center relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold rounded-full">
                MOST POPULAR
              </span>
            </div>
            <Crown className="h-12 w-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">Wealth Architect</h3>
            <p className="text-gray-300 mb-4">Advanced features for wealth building</p>
            <div className="text-3xl font-bold text-cyan-400 mb-2 font-orbitron">$99</div>
            <div className="text-sm text-gray-400 mb-4">Lifetime • Save $1,089 (75% OFF)</div>
            <button
              onClick={() => onUpgrade('wealth-architect')}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Get Pro Lifetime - 75% OFF
            </button>
          </div>

          <div className="glass-effect rounded-xl border border-yellow-400/30 p-6 text-center">
            <Rocket className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">Omniscient Elite</h3>
            <p className="text-gray-300 mb-4">Ultimate intelligence for elite investors</p>
            <div className="text-3xl font-bold text-cyan-400 mb-2 font-orbitron">$999</div>
            <div className="text-sm text-gray-400 mb-4">Lifetime • Save $2,589</div>
            <button
              onClick={() => onUpgrade('omniscient-elite')}
              className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Get Elite Access
            </button>
          </div>
        </div>

        {/* Demo Limitations Notice */}
        <div className="mt-8 bg-yellow-500/10 border border-yellow-400/30 rounded-xl p-6 text-center">
          <Lock className="h-8 w-8 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-yellow-400 mb-2 font-orbitron">🚨 Demo Has Major Limitations</h3>
          <p className="text-yellow-300/80 mb-4">
            You're seeing 5% of what OmniInvest can do. Real insider alerts, live AI predictions, and advanced features require membership.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-6">
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">❌ No Real Data</div>
              <div className="text-red-300/80">Demo data only</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">❌ No Live Alerts</div>
              <div className="text-red-300/80">Miss opportunities</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">❌ No AI Predictions</div>
              <div className="text-red-300/80">No future insights</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-red-400">❌ No Trading</div>
              <div className="text-red-300/80">Analysis only</div>
            </div>
          </div>
          <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4">
            <h4 className="text-lg font-bold text-green-400 mb-2">✅ Full Version Includes:</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="text-green-300">• Real-time insider alerts</div>
              <div className="text-green-300">• Live AI predictions</div>
              <div className="text-green-300">• Direct broker trading</div>
              <div className="text-green-300">• Tax optimization</div>
              <div className="text-green-300">• Advanced risk analysis</div>
              <div className="text-green-300">• Quantum AI engine</div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4 font-orbitron">Ready to Unlock Full Power?</h3>
          <p className="text-gray-300 mb-6">
            Get real-time data, advanced AI, and all premium features with lifetime access
          </p>
          <button
            onClick={() => onUpgrade('wealth-architect')}
            className="px-12 py-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse"
          >
            🚀 Upgrade to Full Platform - 75% OFF
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoSection;