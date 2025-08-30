import React, { useState } from 'react';
import { Calculator, DollarSign, Calendar, FileText, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';

interface TaxEvent {
  id: string;
  type: 'realized_gain' | 'realized_loss' | 'dividend' | 'wash_sale_warning';
  symbol: string;
  amount: number;
  taxImpact: number;
  date: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

interface TaxOptimization {
  id: string;
  strategy: string;
  description: string;
  potentialSavings: number;
  riskLevel: 'low' | 'medium' | 'high';
  timeframe: string;
  requirements: string[];
  steps: string[];
}

interface TaxProfile {
  jurisdiction: string;
  filingStatus: string;
  taxBracket: number;
  capitalGainsRate: number;
  stateRate: number;
  washSaleRules: boolean;
  taxLossCarryforward: number;
}

const mockTaxEvents: TaxEvent[] = [
  {
    id: '1',
    type: 'wash_sale_warning',
    symbol: 'AAPL',
    amount: -2500,
    taxImpact: 0,
    date: '2024-01-15',
    description: 'Selling AAPL at loss within 30 days of purchase would trigger wash sale rule',
    severity: 'high'
  },
  {
    id: '2',
    type: 'realized_gain',
    symbol: 'NVDA',
    amount: 15000,
    taxImpact: 3600,
    date: '2024-01-10',
    description: 'Short-term capital gain from NVDA sale',
    severity: 'medium'
  },
  {
    id: '3',
    type: 'realized_loss',
    symbol: 'META',
    amount: -8000,
    taxImpact: -1920,
    date: '2024-01-08',
    description: 'Tax loss harvesting opportunity from META position',
    severity: 'low'
  }
];

const mockOptimizations: TaxOptimization[] = [
  {
    id: '1',
    strategy: 'Tax Loss Harvesting',
    description: 'Sell losing positions to offset gains while avoiding wash sale rules',
    potentialSavings: 4500,
    riskLevel: 'low',
    timeframe: 'Before year-end',
    requirements: ['Losing positions available', 'No wash sale conflicts', 'Sufficient gains to offset'],
    steps: [
      'Identify positions with unrealized losses >$1,000',
      'Check for wash sale rule violations',
      'Execute sales and reinvest in similar but not identical securities',
      'Wait 31 days before repurchasing original positions'
    ]
  },
  {
    id: '2',
    strategy: 'Long-Term Capital Gains Optimization',
    description: 'Hold positions for >1 year to qualify for lower tax rates',
    potentialSavings: 7200,
    riskLevel: 'medium',
    timeframe: 'Next 6 months',
    requirements: ['Positions held 10+ months', 'Continued conviction in holdings', 'No immediate liquidity needs'],
    steps: [
      'Review positions approaching 1-year holding period',
      'Assess continued fundamental strength',
      'Consider protective options if worried about volatility',
      'Hold until qualifying for long-term treatment'
    ]
  }
];

const TaxOptimizationEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'events' | 'optimizations' | 'profile'>('events');
  const [taxProfile, setTaxProfile] = useState<TaxProfile>({
    jurisdiction: 'US',
    filingStatus: 'single',
    taxBracket: 24,
    capitalGainsRate: 15,
    stateRate: 7,
    washSaleRules: true,
    taxLossCarryforward: 0
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-400/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30';
      case 'low': return 'text-green-400 bg-green-500/20 border-green-400/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-400/30';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'realized_gain': return <TrendingDown className="h-4 w-4 text-red-400" />;
      case 'realized_loss': return <TrendingDown className="h-4 w-4 text-green-400" />;
      case 'dividend': return <DollarSign className="h-4 w-4 text-blue-400" />;
      case 'wash_sale_warning': return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
      default: return <FileText className="h-4 w-4 text-gray-400" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotalTaxImpact = () => {
    return mockTaxEvents.reduce((sum, event) => sum + event.taxImpact, 0);
  };

  const calculatePotentialSavings = () => {
    return mockOptimizations.reduce((sum, opt) => sum + opt.potentialSavings, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Tax Optimization Engine</h2>
          <p className="text-cyan-300/80 mt-1">Maximize after-tax returns with intelligent tax planning</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-xl font-bold text-green-400 font-orbitron">
              {formatCurrency(calculatePotentialSavings())}
            </div>
            <div className="text-sm text-cyan-400/60">Potential Savings</div>
          </div>
          <div className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-green-400" />
            <span className="text-sm text-green-400">Tax Engine Active</span>
          </div>
        </div>
      </div>

      <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('events')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'events'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Tax Events</span>
        </button>
        
        <button
          onClick={() => setActiveTab('optimizations')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'optimizations'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <TrendingDown className="h-4 w-4" />
          <span>Optimizations</span>
        </button>
        
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'profile'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Tax Profile</span>
        </button>
      </div>

      {/* Tax Impact Summary */}
      <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
        <h3 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">2024 Tax Impact Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400 mb-2 font-orbitron">
              {formatCurrency(Math.abs(calculateTotalTaxImpact()))}
            </div>
            <div className="text-sm text-cyan-400/60">Current Tax Liability</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400 mb-2 font-orbitron">
              {formatCurrency(calculatePotentialSavings())}
            </div>
            <div className="text-sm text-cyan-400/60">Potential Savings</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400 mb-2 font-orbitron">
              {taxProfile.capitalGainsRate}%
            </div>
            <div className="text-sm text-cyan-400/60">Capital Gains Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2 font-orbitron">
              Dec 31
            </div>
            <div className="text-sm text-cyan-400/60">Tax Year End</div>
          </div>
        </div>
      </div>

      {activeTab === 'events' && (
        <div className="space-y-4">
          {mockTaxEvents.map((event) => (
            <div
              key={event.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg border ${getSeverityColor(event.severity)}`}>
                    {getEventIcon(event.type)}
                  </div>
                  <div>
                    <h4 className="font-medium text-cyan-100">{event.symbol}</h4>
                    <p className="text-sm text-cyan-400/60">{event.type.replace('_', ' ').toUpperCase()}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-lg font-bold ${event.taxImpact > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {event.taxImpact > 0 ? '+' : ''}{formatCurrency(event.taxImpact)}
                  </div>
                  <div className="text-sm text-cyan-400/60">Tax Impact</div>
                </div>
              </div>
              
              <p className="text-cyan-300/90 mb-3">{event.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-cyan-400/60">Date: {event.date}</span>
                <span className="text-sm text-cyan-400/60">Amount: {formatCurrency(event.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'optimizations' && (
        <div className="space-y-6">
          {mockOptimizations.map((optimization) => (
            <div
              key={optimization.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-cyan-400 font-orbitron mb-2">
                    {optimization.strategy}
                  </h3>
                  <p className="text-cyan-300/80">{optimization.description}</p>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-400 font-orbitron">
                    {formatCurrency(optimization.potentialSavings)}
                  </div>
                  <div className="text-sm text-cyan-400/60">Potential Savings</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Requirements</h4>
                  <div className="space-y-2">
                    {optimization.requirements.map((req, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                        <span className="text-sm text-cyan-300/90">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Implementation Steps</h4>
                  <div className="space-y-2">
                    {optimization.steps.map((step, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-sm text-cyan-300/90">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-cyan-500/30">
                <div className="flex items-center space-x-4 text-sm">
                  <span className="text-cyan-400/60">Risk Level:</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    optimization.riskLevel === 'low' ? 'bg-green-500/20 text-green-400' :
                    optimization.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {optimization.riskLevel.toUpperCase()}
                  </span>
                  <span className="text-cyan-400/60">Timeframe:</span>
                  <span className="text-cyan-100">{optimization.timeframe}</span>
                </div>
                
                <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                  Implement Strategy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">Tax Profile Configuration</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">Tax Jurisdiction</label>
                <select
                  value={taxProfile.jurisdiction}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, jurisdiction: e.target.value }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                >
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">Filing Status</label>
                <select
                  value={taxProfile.filingStatus}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, filingStatus: e.target.value }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                >
                  <option value="single">Single</option>
                  <option value="married_joint">Married Filing Jointly</option>
                  <option value="married_separate">Married Filing Separately</option>
                  <option value="head_of_household">Head of Household</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">Income Tax Bracket (%)</label>
                <input
                  type="number"
                  value={taxProfile.taxBracket}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, taxBracket: Number(e.target.value) }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                  min="0"
                  max="50"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">Capital Gains Rate (%)</label>
                <input
                  type="number"
                  value={taxProfile.capitalGainsRate}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, capitalGainsRate: Number(e.target.value) }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                  min="0"
                  max="30"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">State Tax Rate (%)</label>
                <input
                  type="number"
                  value={taxProfile.stateRate}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, stateRate: Number(e.target.value) }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                  min="0"
                  max="15"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-cyan-300 mb-2">Tax Loss Carryforward</label>
                <input
                  type="number"
                  value={taxProfile.taxLossCarryforward}
                  onChange={(e) => setTaxProfile(prev => ({ ...prev, taxLossCarryforward: Number(e.target.value) }))}
                  className="w-full futuristic-input rounded-lg px-3 py-2 text-cyan-100 focus:outline-none"
                  min="0"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-cyan-500/30">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-cyan-400 font-orbitron">
                  {taxProfile.taxBracket + taxProfile.stateRate}%
                </div>
                <div className="text-sm text-cyan-400/60">Total Tax Rate</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-400 font-orbitron">
                  {formatCurrency(calculateTotalTaxImpact())}
                </div>
                <div className="text-sm text-cyan-400/60">YTD Tax Impact</div>
              </div>
              <div>
                <div className="text-lg font-bold text-purple-400 font-orbitron">
                  {formatCurrency(calculatePotentialSavings())}
                </div>
                <div className="text-sm text-cyan-400/60">Optimization Potential</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaxOptimizationEngine;