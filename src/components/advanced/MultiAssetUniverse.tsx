import React, { useState } from 'react';
import { Globe, TrendingUp, Coins, Building, Gem, BarChart, Eye, Zap } from 'lucide-react';

interface AssetClass {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  allocation: number;
  performance: number;
  volatility: number;
  correlation: number;
  liquidity: 'high' | 'medium' | 'low';
  dataQuality: number;
  lastUpdate: string;
}

interface CrossAssetSignal {
  id: string;
  type: 'rotation' | 'correlation_break' | 'liquidity_stress' | 'macro_shift';
  title: string;
  description: string;
  affectedAssets: string[];
  confidence: number;
  timeframe: string;
  actionable: boolean;
}

const assetClasses: AssetClass[] = [
  {
    id: 'equities',
    name: 'Global Equities',
    icon: TrendingUp,
    allocation: 65,
    performance: 12.4,
    volatility: 18.2,
    correlation: 1.0,
    liquidity: 'high',
    dataQuality: 98,
    lastUpdate: 'Real-time'
  },
  {
    id: 'bonds',
    name: 'Fixed Income',
    icon: BarChart,
    allocation: 20,
    performance: 4.2,
    volatility: 6.8,
    correlation: -0.3,
    liquidity: 'high',
    dataQuality: 95,
    lastUpdate: 'Real-time'
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    icon: Coins,
    allocation: 8,
    performance: 45.7,
    volatility: 78.3,
    correlation: 0.2,
    liquidity: 'medium',
    dataQuality: 92,
    lastUpdate: 'Real-time'
  },
  {
    id: 'real_estate',
    name: 'Real Estate',
    icon: Building,
    allocation: 5,
    performance: 8.9,
    volatility: 12.1,
    correlation: 0.1,
    liquidity: 'low',
    dataQuality: 78,
    lastUpdate: '1 day ago'
  },
  {
    id: 'commodities',
    name: 'Commodities',
    icon: Gem,
    allocation: 2,
    performance: 15.3,
    volatility: 24.6,
    correlation: -0.1,
    liquidity: 'medium',
    dataQuality: 85,
    lastUpdate: '15 minutes ago'
  }
];

const mockSignals: CrossAssetSignal[] = [
  {
    id: '1',
    type: 'rotation',
    title: 'Bond-to-Equity Rotation Signal',
    description: 'Institutional flows suggest major rotation from bonds to equities as yield curve steepens',
    affectedAssets: ['US Treasuries', 'Corporate Bonds', 'Large Cap Equities'],
    confidence: 84,
    timeframe: '2-4 weeks',
    actionable: true
  },
  {
    id: '2',
    type: 'correlation_break',
    title: 'Crypto-Equity Correlation Breakdown',
    description: 'Bitcoin correlation with tech stocks dropping to 6-month lows, suggesting independent price action',
    affectedAssets: ['Bitcoin', 'Ethereum', 'Tech Stocks'],
    confidence: 91,
    timeframe: '1-2 weeks',
    actionable: true
  },
  {
    id: '3',
    type: 'macro_shift',
    title: 'Dollar Strength Impacting Commodities',
    description: 'Rising dollar strength creating headwinds for commodity prices, particularly gold and oil',
    affectedAssets: ['Gold', 'Oil', 'Industrial Metals', 'Agricultural Commodities'],
    confidence: 76,
    timeframe: '4-8 weeks',
    actionable: false
  }
];

const MultiAssetUniverse: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState<AssetClass>(assetClasses[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'correlations' | 'signals'>('overview');

  const getLiquidityColor = (liquidity: string) => {
    switch (liquidity) {
      case 'high': return 'text-green-400 bg-green-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'low': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getCorrelationColor = (correlation: number) => {
    const abs = Math.abs(correlation);
    if (abs > 0.7) return 'text-red-400';
    if (abs > 0.3) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getSignalTypeColor = (type: string) => {
    switch (type) {
      case 'rotation': return 'text-blue-400 bg-blue-500/20 border-blue-400/30';
      case 'correlation_break': return 'text-purple-400 bg-purple-500/20 border-purple-400/30';
      case 'liquidity_stress': return 'text-red-400 bg-red-500/20 border-red-400/30';
      case 'macro_shift': return 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-400/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Multi-Asset Universe</h2>
          <p className="text-cyan-300/80 mt-1">Unified view across all asset classes with cross-asset signals</p>
        </div>
        <div className="flex items-center space-x-2">
          <Globe className="h-5 w-5 text-blue-400" />
          <span className="text-sm text-blue-400">5 Asset Classes Tracked</span>
        </div>
      </div>

      <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'overview'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Eye className="h-4 w-4" />
          <span>Asset Overview</span>
        </button>
        
        <button
          onClick={() => setActiveTab('correlations')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'correlations'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <BarChart className="h-4 w-4" />
          <span>Correlations</span>
        </button>
        
        <button
          onClick={() => setActiveTab('signals')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'signals'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Zap className="h-4 w-4" />
          <span>Cross-Asset Signals</span>
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {assetClasses.map((asset) => {
            const Icon = asset.icon;
            return (
              <div
                key={asset.id}
                onClick={() => setSelectedAsset(asset)}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  selectedAsset.id === asset.id
                    ? 'glass-effect border-cyan-400/50 scale-105'
                    : 'glass-effect border-cyan-500/30 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mx-auto mb-3">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-cyan-400 mb-2">{asset.name}</h3>
                  
                  <div className="space-y-2">
                    <div className="text-lg font-bold text-green-400 font-orbitron">
                      +{asset.performance}%
                    </div>
                    <div className="text-sm text-cyan-400/60">YTD Return</div>
                    
                    <div className="text-sm text-cyan-100">
                      {asset.allocation}% allocation
                    </div>
                    
                    <div className={`px-2 py-1 rounded-full text-xs ${getLiquidityColor(asset.liquidity)}`}>
                      {asset.liquidity.toUpperCase()} LIQ
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'correlations' && (
        <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">Asset Correlation Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-3 text-cyan-400">Asset Class</th>
                  {assetClasses.map((asset) => (
                    <th key={asset.id} className="text-center p-3 text-cyan-400">
                      {asset.name.split(' ')[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assetClasses.map((rowAsset) => (
                  <tr key={rowAsset.id}>
                    <td className="p-3 text-cyan-100 font-medium">{rowAsset.name}</td>
                    {assetClasses.map((colAsset) => {
                      const correlation = rowAsset.id === colAsset.id ? 1.0 : 
                        (Math.random() * 2 - 1); // Mock correlation
                      return (
                        <td key={colAsset.id} className="text-center p-3">
                          <span className={`font-bold ${getCorrelationColor(correlation)}`}>
                            {correlation.toFixed(2)}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'signals' && (
        <div className="space-y-4">
          {mockSignals.map((signal) => (
            <div
              key={signal.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm border ${getSignalTypeColor(signal.type)}`}>
                      {signal.type.replace('_', ' ').toUpperCase()}
                    </span>
                    <h3 className="text-lg font-semibold text-cyan-400">{signal.title}</h3>
                  </div>
                  <p className="text-cyan-300/80">{signal.description}</p>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-green-400 font-orbitron">
                    {signal.confidence}%
                  </div>
                  <div className="text-sm text-cyan-400/60">Confidence</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Affected Assets</h4>
                  <div className="flex flex-wrap gap-2">
                    {signal.affectedAssets.map((asset) => (
                      <span
                        key={asset}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-400/30"
                      >
                        {asset}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-cyan-400/60">Timeframe:</span>
                    <span className="text-cyan-100 ml-2">{signal.timeframe}</span>
                  </div>
                  {signal.actionable && (
                    <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                      Create Strategy
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiAssetUniverse;