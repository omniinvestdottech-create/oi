import React, { useState } from 'react';
import { Brain, Search, Calendar, FileText, TrendingUp, AlertTriangle, Lightbulb, Target } from 'lucide-react';

interface CauseAnalysis {
  id: string;
  tradeId: string;
  insider: string;
  symbol: string;
  action: 'buy' | 'sell';
  amount: number;
  date: string;
  probableCauses: {
    id: string;
    type: 'news_event' | 'earnings' | 'regulation' | 'insider_info' | 'technical' | 'macro_economic';
    title: string;
    description: string;
    confidence: number;
    timeCorrelation: string;
    sources: string[];
    impact: 'primary' | 'secondary' | 'tertiary';
  }[];
  overallConfidence: number;
  aiReasoning: string;
  alternativeTheories: string[];
}

const mockCauseAnalyses: CauseAnalysis[] = [
  {
    id: '1',
    tradeId: 'trade_001',
    insider: 'Elon Musk',
    symbol: 'TSLA',
    action: 'buy',
    amount: 2500000,
    date: '2024-01-15',
    probableCauses: [
      {
        id: 'cause_1',
        type: 'news_event',
        title: 'Tesla Q4 Delivery Numbers Beat Expectations',
        description: 'Tesla announced Q4 2023 deliveries of 484,507 vehicles, beating analyst estimates of 473,000. This represents 20% year-over-year growth.',
        confidence: 94,
        timeCorrelation: '2 days before trade',
        sources: ['Tesla Press Release', 'Reuters', 'Bloomberg', 'Wall Street Journal'],
        impact: 'primary'
      },
      {
        id: 'cause_2',
        type: 'regulation',
        title: 'New EV Tax Credit Expansion',
        description: 'Congress passed expanded EV tax credits up to $7,500 for Tesla vehicles, effective immediately. This directly benefits Tesla sales.',
        confidence: 87,
        timeCorrelation: '1 week before trade',
        sources: ['Congressional Record', 'IRS Guidelines', 'Automotive News'],
        impact: 'secondary'
      },
      {
        id: 'cause_3',
        type: 'insider_info',
        title: 'Potential Robotaxi Announcement',
        description: 'Internal sources suggest Tesla may announce full self-driving robotaxi service launch date. Elon\'s purchase timing suggests advance knowledge.',
        confidence: 76,
        timeCorrelation: 'Speculative - future event',
        sources: ['Industry Insiders', 'Patent Filings', 'Regulatory Submissions'],
        impact: 'tertiary'
      }
    ],
    overallConfidence: 89,
    aiReasoning: 'High confidence analysis based on strong correlation between positive Tesla news and Elon\'s purchase timing. The Q4 delivery beat was the most likely primary catalyst, with regulatory support providing additional conviction. The timing suggests Elon had advance knowledge of strong delivery numbers.',
    alternativeTheories: [
      'Personal liquidity needs requiring stock sale conversion to purchase',
      'Tax optimization strategy for year-end planning',
      'Market timing based on technical analysis rather than fundamental news'
    ]
  },
  {
    id: '2',
    tradeId: 'trade_002',
    insider: 'Nancy Pelosi',
    symbol: 'NVDA',
    action: 'buy',
    amount: 1800000,
    date: '2024-01-12',
    probableCauses: [
      {
        id: 'cause_4',
        type: 'regulation',
        title: 'AI Infrastructure Bill Advancement',
        description: 'House committee advanced $50B AI infrastructure bill that heavily benefits NVIDIA\'s data center business. Pelosi sits on relevant committee.',
        confidence: 92,
        timeCorrelation: '3 days before trade',
        sources: ['House Committee Records', 'Congressional Bills', 'Politico', 'The Hill'],
        impact: 'primary'
      },
      {
        id: 'cause_5',
        type: 'earnings',
        title: 'NVIDIA Earnings Preview Leaked Positive',
        description: 'Whisper numbers suggest NVIDIA will significantly beat Q4 earnings expectations, particularly in data center revenue.',
        confidence: 78,
        timeCorrelation: '1 week before trade',
        sources: ['Wall Street Research', 'Earnings Whispers', 'Supply Chain Checks'],
        impact: 'secondary'
      },
      {
        id: 'cause_6',
        type: 'insider_info',
        title: 'Government AI Contract Awards',
        description: 'Classified government AI contracts worth $2.3B reportedly awarded to companies using NVIDIA chips. Pelosi may have advance knowledge.',
        confidence: 68,
        timeCorrelation: 'Speculative timing',
        sources: ['Defense Contractors', 'Government Procurement', 'Industry Sources'],
        impact: 'tertiary'
      }
    ],
    overallConfidence: 85,
    aiReasoning: 'Strong correlation between Pelosi\'s committee work on AI infrastructure and her NVIDIA purchase. The timing immediately after committee advancement of the AI bill suggests probable cause. Her position provides access to information about government spending that could benefit NVIDIA.',
    alternativeTheories: [
      'General AI sector momentum following ChatGPT success',
      'Technical analysis showing NVIDIA oversold condition',
      'Portfolio rebalancing from other tech positions'
    ]
  }
];

const ProbableCause: React.FC = () => {
  const [selectedAnalysis, setSelectedAnalysis] = useState<CauseAnalysis>(mockCauseAnalyses[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const getCauseTypeIcon = (type: string) => {
    switch (type) {
      case 'news_event': return <FileText className="h-4 w-4" />;
      case 'earnings': return <TrendingUp className="h-4 w-4" />;
      case 'regulation': return <AlertTriangle className="h-4 w-4" />;
      case 'insider_info': return <Lightbulb className="h-4 w-4" />;
      case 'technical': return <Target className="h-4 w-4" />;
      case 'macro_economic': return <Calendar className="h-4 w-4" />;
      default: return <Brain className="h-4 w-4" />;
    }
  };

  const getCauseTypeColor = (type: string) => {
    switch (type) {
      case 'news_event': return 'text-blue-400 bg-blue-500/20 border-blue-400/30';
      case 'earnings': return 'text-green-400 bg-green-500/20 border-green-400/30';
      case 'regulation': return 'text-red-400 bg-red-500/20 border-red-400/30';
      case 'insider_info': return 'text-purple-400 bg-purple-500/20 border-purple-400/30';
      case 'technical': return 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30';
      case 'macro_economic': return 'text-cyan-400 bg-cyan-500/20 border-cyan-400/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-400/30';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'primary': return 'text-red-400 bg-red-500/20 border-red-400/30';
      case 'secondary': return 'text-yellow-400 bg-yellow-500/20 border-yellow-400/30';
      case 'tertiary': return 'text-blue-400 bg-blue-500/20 border-blue-400/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-400/30';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-400';
    if (confidence >= 75) return 'text-yellow-400';
    if (confidence >= 60) return 'text-orange-400';
    return 'text-red-400';
  };

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Probable Cause Analysis</h2>
          <p className="text-cyan-300/80 mt-1">AI-powered research into why insiders made specific trades</p>
        </div>
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-purple-400 animate-pulse" />
          <span className="text-sm text-purple-400">AI Research Engine Active</span>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="glass-effect rounded-xl border border-cyan-500/30 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
          <input
            type="text"
            placeholder="Search by insider name, stock symbol, or event..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 futuristic-input rounded-lg text-cyan-100 placeholder-cyan-400/60 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analysis List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-cyan-400 font-orbitron">Recent Analyses</h3>
          {mockCauseAnalyses.map((analysis) => (
            <div
              key={analysis.id}
              onClick={() => setSelectedAnalysis(analysis)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedAnalysis.id === analysis.id
                  ? 'glass-effect border-cyan-400/50'
                  : 'glass-effect border-cyan-500/30 hover:border-cyan-400/50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-cyan-100">{analysis.insider}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      analysis.action === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {analysis.action.toUpperCase()}
                    </span>
                    <span className="text-cyan-400 font-medium">{analysis.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getConfidenceColor(analysis.overallConfidence)}`}>
                    {analysis.overallConfidence}%
                  </div>
                  <div className="text-xs text-cyan-400/60">Confidence</div>
                </div>
              </div>
              
              <div className="text-sm text-cyan-300/80 mb-2">
                {formatAmount(analysis.amount)} • {analysis.date}
              </div>
              
              <div className="text-xs text-cyan-400/60">
                {analysis.probableCauses.length} probable causes identified
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Analysis */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-cyan-400 font-orbitron">
                  Why {selectedAnalysis.insider} {selectedAnalysis.action === 'buy' ? 'Bought' : 'Sold'} {selectedAnalysis.symbol}
                </h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-cyan-300/80">{formatAmount(selectedAnalysis.amount)}</span>
                  <span className="text-cyan-500/60">•</span>
                  <span className="text-cyan-300/80">{selectedAnalysis.date}</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-3xl font-bold ${getConfidenceColor(selectedAnalysis.overallConfidence)}`}>
                  {selectedAnalysis.overallConfidence}%
                </div>
                <div className="text-sm text-cyan-400/60">Overall Confidence</div>
              </div>
            </div>

            {/* AI Reasoning Summary */}
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Brain className="h-5 w-5 text-purple-400" />
                <h4 className="font-semibold text-purple-400">AI Analysis Summary</h4>
              </div>
              <p className="text-purple-300/90 leading-relaxed">{selectedAnalysis.aiReasoning}</p>
            </div>

            {/* Probable Causes */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-cyan-400 font-orbitron">Probable Causes (Ranked by Likelihood)</h4>
              {selectedAnalysis.probableCauses
                .sort((a, b) => b.confidence - a.confidence)
                .map((cause, index) => (
                <div key={cause.id} className="p-4 bg-white/5 rounded-lg border border-cyan-500/20">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className={`p-2 rounded-lg border ${getCauseTypeColor(cause.type)}`}>
                        {getCauseTypeIcon(cause.type)}
                      </div>
                      <div>
                        <h5 className="font-medium text-cyan-100">{cause.title}</h5>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs border ${getCauseTypeColor(cause.type)}`}>
                            {cause.type.replace('_', ' ').toUpperCase()}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs border ${getImpactColor(cause.impact)}`}>
                            {cause.impact.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`text-xl font-bold ${getConfidenceColor(cause.confidence)}`}>
                        {cause.confidence}%
                      </div>
                      <div className="text-xs text-cyan-400/60">Confidence</div>
                    </div>
                  </div>
                  
                  <p className="text-cyan-300/90 mb-3 leading-relaxed">{cause.description}</p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-medium text-cyan-400 block mb-2">Time Correlation:</span>
                      <span className="text-sm text-cyan-100">{cause.timeCorrelation}</span>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-cyan-400 block mb-2">Sources:</span>
                      <div className="flex flex-wrap gap-1">
                        {cause.sources.map((source, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-400/30"
                          >
                            {source}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Alternative Theories */}
            <div className="mt-6 pt-4 border-t border-cyan-500/30">
              <h4 className="text-lg font-semibold text-cyan-400 mb-3 font-orbitron">Alternative Theories</h4>
              <div className="space-y-2">
                {selectedAnalysis.alternativeTheories.map((theory, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2"></div>
                    <p className="text-sm text-cyan-300/80">{theory}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Research Methodology */}
          <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
            <h4 className="text-lg font-semibold text-cyan-400 mb-4 font-orbitron">AI Research Methodology</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-cyan-400 mb-3">Data Sources Analyzed</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">News Articles:</span>
                    <span className="text-cyan-100">2,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">SEC Filings:</span>
                    <span className="text-cyan-100">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Congressional Records:</span>
                    <span className="text-cyan-100">89</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Social Media Posts:</span>
                    <span className="text-cyan-100">12,456</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Patent Filings:</span>
                    <span className="text-cyan-100">234</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="font-medium text-cyan-400 mb-3">Analysis Metrics</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Processing Time:</span>
                    <span className="text-cyan-100">2.3 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Correlation Score:</span>
                    <span className="text-green-400">0.89</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Source Reliability:</span>
                    <span className="text-green-400">94%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Time Accuracy:</span>
                    <span className="text-green-400">±2.1 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cyan-300/80">Historical Accuracy:</span>
                    <span className="text-green-400">91.7%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProbableCause;