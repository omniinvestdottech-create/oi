import React, { useState } from 'react';
import { Brain, GitBranch, Target, Lightbulb, TrendingUp, AlertTriangle, Eye, Zap } from 'lucide-react';

interface CausalChain {
  id: string;
  rootCause: string;
  intermediateSteps: string[];
  finalEffect: string;
  confidence: number;
  timeframe: string;
  strength: 'weak' | 'moderate' | 'strong';
  evidence: string[];
  counterEvidence: string[];
}

interface CausalHypothesis {
  id: string;
  hypothesis: string;
  probability: number;
  impact: number;
  timeToManifestation: string;
  keyIndicators: string[];
  testableImplications: string[];
  hedgingStrategies: string[];
}

const mockCausalChains: CausalChain[] = [
  {
    id: '1',
    rootCause: 'Federal Reserve Policy Shift',
    intermediateSteps: [
      'Interest rates increase by 0.75%',
      'Growth stocks become less attractive',
      'Tech sector rotation begins',
      'Insider selling accelerates'
    ],
    finalEffect: 'NVDA price decline of 15-20%',
    confidence: 87,
    timeframe: '2-6 weeks',
    strength: 'strong',
    evidence: [
      'Fed meeting minutes show hawkish sentiment',
      'Tech CEOs reducing positions by 23%',
      'Historical correlation: 0.89 between rate hikes and tech selloffs',
      'Options flow shows increased put buying'
    ],
    counterEvidence: [
      'AI infrastructure spending remains strong',
      'Earnings guidance still positive',
      'International demand growing'
    ]
  },
  {
    id: '2',
    rootCause: 'China Trade Policy Announcement',
    intermediateSteps: [
      'New semiconductor export restrictions',
      'Supply chain disruption fears',
      'Investor uncertainty increases',
      'Defensive positioning begins'
    ],
    finalEffect: 'Broad tech sector volatility spike',
    confidence: 74,
    timeframe: '1-3 weeks',
    strength: 'moderate',
    evidence: [
      'Congressional committee scheduling hearings',
      'Diplomatic tensions escalating',
      'Supply chain executives meeting urgently',
      'Currency hedging activity increasing'
    ],
    counterEvidence: [
      'Previous restrictions had limited impact',
      'Alternative suppliers available',
      'Diplomatic channels remain open'
    ]
  }
];

const mockHypotheses: CausalHypothesis[] = [
  {
    id: '1',
    hypothesis: 'AI Infrastructure Boom Drives 5-Year Supercycle',
    probability: 78,
    impact: 85,
    timeToManifestation: '6-18 months',
    keyIndicators: [
      'Data center construction permits',
      'Electricity grid capacity expansion',
      'Semiconductor fab construction',
      'Corporate AI spending announcements'
    ],
    testableImplications: [
      'NVDA revenue growth >50% for 3 consecutive quarters',
      'Power utility stocks outperform by 20%',
      'Real estate near data centers appreciates 30%+',
      'Semiconductor equipment orders increase 200%'
    ],
    hedgingStrategies: [
      'Long NVDA calls, short QQQ puts for tech concentration risk',
      'Long utility stocks as infrastructure play',
      'Short traditional data storage companies',
      'Long copper and rare earth metals'
    ]
  },
  {
    id: '2',
    hypothesis: 'Regulatory Crackdown Fragments Big Tech',
    probability: 65,
    impact: 70,
    timeToManifestation: '12-36 months',
    keyIndicators: [
      'Antitrust lawsuit filings',
      'Congressional hearing frequency',
      'Executive testimony scheduling',
      'Lobbying expenditure increases'
    ],
    testableImplications: [
      'Big Tech stocks underperform small tech by 25%',
      'Regulatory compliance costs increase 300%',
      'Spin-off announcements from major platforms',
      'Increased M&A activity in smaller tech firms'
    ],
    hedgingStrategies: [
      'Long small-cap tech ETF, short large-cap tech',
      'Long cybersecurity and compliance software',
      'Short advertising-dependent platforms',
      'Long international tech alternatives'
    ]
  }
];

const CausalAnalysisEngine: React.FC = () => {
  const [selectedChain, setSelectedChain] = useState<CausalChain>(mockCausalChains[0]);
  const [activeTab, setActiveTab] = useState<'chains' | 'hypotheses' | 'interventions'>('chains');

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'strong': return 'text-red-400 bg-red-500/20 border-red-400/30';
      case 'moderate': return 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30';
      case 'weak': return 'text-green-400 bg-green-500/20 border-green-400/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-400/30';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-400';
    if (confidence >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getProbabilityColor = (probability: number) => {
    if (probability >= 75) return 'text-red-400';
    if (probability >= 50) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Causal Analysis Engine</h2>
          <p className="text-cyan-300/80 mt-1">Discover true cause-and-effect relationships in markets</p>
        </div>
        <div className="flex items-center space-x-2">
          <GitBranch className="h-5 w-5 text-purple-400 animate-pulse" />
          <span className="text-sm text-purple-400">Causal AI Active</span>
        </div>
      </div>

      <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('chains')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'chains'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <GitBranch className="h-4 w-4" />
          <span>Causal Chains</span>
        </button>
        
        <button
          onClick={() => setActiveTab('hypotheses')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'hypotheses'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Lightbulb className="h-4 w-4" />
          <span>Hypotheses</span>
        </button>
        
        <button
          onClick={() => setActiveTab('interventions')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'interventions'
              ? 'bg-cyan-500/20 text-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Target className="h-4 w-4" />
          <span>Interventions</span>
        </button>
      </div>

      {activeTab === 'chains' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-cyan-400 font-orbitron">Active Causal Chains</h3>
            {mockCausalChains.map((chain) => (
              <div
                key={chain.id}
                onClick={() => setSelectedChain(chain)}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  selectedChain.id === chain.id
                    ? 'glass-effect border-cyan-400/50'
                    : 'glass-effect border-cyan-500/30 hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-cyan-100">{chain.rootCause}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs border ${getStrengthColor(chain.strength)}`}>
                    {chain.strength.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-cyan-300/80 mb-2">{chain.finalEffect}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-medium ${getConfidenceColor(chain.confidence)}`}>
                    {chain.confidence}% confidence
                  </span>
                  <span className="text-cyan-400/60">{chain.timeframe}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 glass-effect rounded-xl border border-cyan-500/30 p-6">
            <h3 className="text-xl font-bold text-cyan-400 font-orbitron mb-6">
              Causal Chain Analysis
            </h3>
            
            <div className="space-y-6">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">Root Cause</h4>
                <div className="p-4 bg-red-500/10 rounded-lg border border-red-400/30">
                  <span className="text-red-400 font-medium">{selectedChain.rootCause}</span>
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="w-px h-8 bg-gradient-to-b from-red-400 to-yellow-400"></div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-cyan-400 mb-4 text-center">Causal Steps</h4>
                <div className="space-y-3">
                  {selectedChain.intermediateSteps.map((step, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 p-3 bg-white/5 rounded-lg">
                        <span className="text-cyan-300/90">{step}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="w-px h-8 bg-gradient-to-b from-yellow-400 to-green-400"></div>
              </div>
              
              <div className="text-center">
                <h4 className="text-lg font-semibold text-cyan-400 mb-4">Final Effect</h4>
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-400/30">
                  <span className="text-green-400 font-medium">{selectedChain.finalEffect}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-cyan-400 mb-3">Supporting Evidence</h4>
                <div className="space-y-2">
                  {selectedChain.evidence.map((evidence, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                      <span className="text-sm text-cyan-300/90">{evidence}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-md font-medium text-cyan-400 mb-3">Counter Evidence</h4>
                <div className="space-y-2">
                  {selectedChain.counterEvidence.map((counter, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5" />
                      <span className="text-sm text-cyan-300/90">{counter}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'hypotheses' && (
        <div className="space-y-6">
          {mockHypotheses.map((hypothesis) => (
            <div
              key={hypothesis.id}
              className="glass-effect rounded-xl border border-cyan-500/30 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-cyan-400 font-orbitron mb-2">
                    {hypothesis.hypothesis}
                  </h3>
                  <p className="text-cyan-300/80">Time to manifestation: {hypothesis.timeToManifestation}</p>
                </div>
                
                <div className="text-right">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className={`text-xl font-bold ${getProbabilityColor(hypothesis.probability)}`}>
                        {hypothesis.probability}%
                      </div>
                      <div className="text-sm text-cyan-400/60">Probability</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-red-400">
                        {hypothesis.impact}%
                      </div>
                      <div className="text-sm text-cyan-400/60">Impact</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Key Indicators</h4>
                  <div className="space-y-2">
                    {hypothesis.keyIndicators.map((indicator, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Eye className="h-4 w-4 text-blue-400 mt-0.5" />
                        <span className="text-sm text-cyan-300/90">{indicator}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Testable Implications</h4>
                  <div className="space-y-2">
                    {hypothesis.testableImplications.map((implication, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Target className="h-4 w-4 text-green-400 mt-0.5" />
                        <span className="text-sm text-cyan-300/90">{implication}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-cyan-400 mb-3">Hedging Strategies</h4>
                  <div className="space-y-2">
                    {hypothesis.hedgingStrategies.map((strategy, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Shield className="h-4 w-4 text-purple-400 mt-0.5" />
                        <span className="text-sm text-cyan-300/90">{strategy}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'interventions' && (
        <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">Intervention Strategies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-md font-medium text-cyan-400 mb-3">Preventive Actions</h4>
              <div className="space-y-3">
                {[
                  'Hedge tech exposure with defensive sectors',
                  'Increase cash position before Fed meetings',
                  'Buy volatility protection during earnings season',
                  'Diversify into international markets'
                ].map((action, index) => (
                  <div key={index} className="p-3 bg-blue-500/10 rounded-lg border border-blue-400/30">
                    <span className="text-blue-300/90">{action}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-md font-medium text-cyan-400 mb-3">Opportunistic Actions</h4>
              <div className="space-y-3">
                {[
                  'Buy quality stocks during panic selling',
                  'Increase leverage when volatility is low',
                  'Accumulate during insider selling waves',
                  'Scale into positions during corrections'
                ].map((action, index) => (
                  <div key={index} className="p-3 bg-green-500/10 rounded-lg border border-green-400/30">
                    <span className="text-green-300/90">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CausalAnalysisEngine;