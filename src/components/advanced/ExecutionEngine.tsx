import React, { useState } from 'react';
import { Zap, Target, Shield, Clock, TrendingUp, AlertTriangle, CheckCircle, DollarSign } from 'lucide-react';

interface BrokerConnection {
  id: string;
  name: string;
  status: 'connected' | 'disconnected' | 'error';
  accountValue: number;
  buyingPower: number;
  lastSync: string;
  features: string[];
}

interface TradeOrder {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  orderType: 'market' | 'limit' | 'stop' | 'stop_limit';
  price?: number;
  stopPrice?: number;
  timeInForce: 'day' | 'gtc' | 'ioc' | 'fok';
  status: 'pending' | 'filled' | 'cancelled' | 'rejected';
  estimatedSlippage: number;
  estimatedCost: number;
  reasoning: string;
}

const mockBrokers: BrokerConnection[] = [
  {
    id: 'schwab',
    name: 'Charles Schwab',
    status: 'connected',
    accountValue: 125000,
    buyingPower: 45000,
    lastSync: '2 minutes ago',
    features: ['Stocks', 'ETFs', 'Options', 'Mutual Funds']
  },
  {
    id: 'fidelity',
    name: 'Fidelity',
    status: 'disconnected',
    accountValue: 0,
    buyingPower: 0,
    lastSync: 'Never',
    features: ['Stocks', 'ETFs', 'Options', 'Bonds']
  },
  {
    id: 'interactive',
    name: 'Interactive Brokers',
    status: 'error',
    accountValue: 0,
    buyingPower: 0,
    lastSync: '1 hour ago',
    features: ['Stocks', 'ETFs', 'Options', 'Futures', 'Forex']
  }
];

const mockOrders: TradeOrder[] = [
  {
    id: '1',
    symbol: 'NVDA',
    side: 'buy',
    quantity: 10,
    orderType: 'limit',
    price: 870.00,
    timeInForce: 'day',
    status: 'pending',
    estimatedSlippage: 0.12,
    estimatedCost: 8700,
    reasoning: 'AI detected strong insider accumulation pattern with 94% confidence'
  },
  {
    id: '2',
    symbol: 'TSLA',
    side: 'sell',
    quantity: 25,
    orderType: 'stop_limit',
    price: 245.00,
    stopPrice: 240.00,
    timeInForce: 'gtc',
    status: 'filled',
    estimatedSlippage: 0.08,
    estimatedCost: 6125,
    reasoning: 'Risk management: Position exceeded 15% portfolio allocation limit'
  }
];

const ExecutionEngine: React.FC = () => {
  const [selectedBroker, setSelectedBroker] = useState<string>('schwab');
  const [activeTab, setActiveTab] = useState<'brokers' | 'orders' | 'routing'>('brokers');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-400 bg-green-500/20';
      case 'disconnected': return 'text-gray-400 bg-gray-500/20';
      case 'error': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'filled': return 'text-green-400 bg-green-500/20';
      case 'pending': return 'text-yellow-400 bg-yellow-500/20';
      case 'cancelled': return 'text-gray-400 bg-gray-500/20';
      case 'rejected': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Execution Engine</h2>
          <p className="text-cyan-300/80 mt-1">Direct trading integration with smart order routing</p>
        </div>
        <div className="flex items-center space-x-2">
          <Zap className="h-5 w-5 text-green-400" />
          <span className="text-sm text-green-400">Smart Routing Active</span>
        </div>
      </div>

      <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('brokers')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'brokers'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Shield className="h-4 w-4" />
          <span>Broker Connections</span>
        </button>
        
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'orders'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Target className="h-4 w-4" />
          <span>Order Management</span>
        </button>
        
        <button
          onClick={() => setActiveTab('routing')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'routing'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Smart Routing</span>
        </button>
      </div>

      {activeTab === 'brokers' && (
        <div className="space-y-4">
          {mockBrokers.map((broker) => (
            <div
              key={broker.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400">{broker.name}</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {broker.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-400/30"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(broker.status)}`}>
                    {broker.status.toUpperCase()}
                  </span>
                  {broker.status === 'connected' ? (
                    <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-400/30 hover:bg-red-500/30 transition-colors">
                      Disconnect
                    </button>
                  ) : (
                    <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-400/30 hover:bg-green-500/30 transition-colors">
                      Connect
                    </button>
                  )}
                </div>
              </div>
              
              {broker.status === 'connected' && (
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-xl font-bold text-green-400 font-orbitron">
                      {formatCurrency(broker.accountValue)}
                    </div>
                    <div className="text-sm text-cyan-400/60">Account Value</div>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-xl font-bold text-blue-400 font-orbitron">
                      {formatCurrency(broker.buyingPower)}
                    </div>
                    <div className="text-sm text-cyan-400/60">Buying Power</div>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-sm text-cyan-100">{broker.lastSync}</div>
                    <div className="text-sm text-cyan-400/60">Last Sync</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <div
              key={order.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-cyan-400">{order.symbol}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.side === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {order.side.toUpperCase()}
                    </span>
                    <span className="text-cyan-300/80">{order.quantity} shares</span>
                  </div>
                  <p className="text-cyan-300/80 text-sm mb-2">{order.reasoning}</p>
                  <div className="text-xs text-cyan-400/60">
                    {order.orderType.toUpperCase()} • {order.timeInForce.toUpperCase()}
                    {order.price && ` • $${order.price}`}
                  </div>
                </div>
                
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm ${getOrderStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </span>
                  <div className="text-lg font-bold text-cyan-400 mt-2 font-orbitron">
                    {formatCurrency(order.estimatedCost)}
                  </div>
                  <div className="text-xs text-cyan-400/60">Est. Cost</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-cyan-400/60">Est. Slippage:</span>
                  <span className="text-yellow-400">{order.estimatedSlippage}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-400/60">Order Type:</span>
                  <span className="text-cyan-100">{order.orderType.replace('_', ' ').toUpperCase()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'routing' && (
        <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">Smart Order Routing</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-md font-medium text-cyan-400 mb-3">Routing Preferences</h4>
              <div className="space-y-3">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded text-cyan-500" />
                  <span className="text-cyan-300">Minimize slippage</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded text-cyan-500" />
                  <span className="text-cyan-300">Avoid dark pools</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-cyan-500" />
                  <span className="text-cyan-300">Speed over price</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded text-cyan-500" />
                  <span className="text-cyan-300">Tax optimization</span>
                </label>
              </div>
            </div>
            
            <div>
              <h4 className="text-md font-medium text-cyan-400 mb-3">Execution Analytics</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-cyan-300/80">Avg Slippage:</span>
                  <span className="text-green-400">0.08%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-300/80">Fill Rate:</span>
                  <span className="text-green-400">97.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-300/80">Avg Fill Time:</span>
                  <span className="text-blue-400">2.3 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cyan-300/80">Cost Savings:</span>
                  <span className="text-green-400">$2,847</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExecutionEngine;