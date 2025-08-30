import React, { useState, useRef, useEffect } from 'react';
import { Search, Mic, Brain, Zap, MessageCircle, Lightbulb, Target } from 'lucide-react';

interface QueryResult {
  id: string;
  type: 'insight' | 'data' | 'recommendation' | 'analysis';
  title: string;
  content: string;
  confidence: number;
  sources: string[];
  actionable: boolean;
  relatedQueries: string[];
}

interface QuerySuggestion {
  category: string;
  queries: string[];
}

const querySuggestions: QuerySuggestion[] = [
  {
    category: 'Insider Analysis',
    queries: [
      'Show me all tech CEOs who bought AI stocks after earnings beats',
      'Which politicians bought defense stocks before Ukraine war?',
      'Find billionaires who sold before market crashes',
      'What stocks do celebrities buy most often?'
    ]
  },
  {
    category: 'Market Intelligence',
    queries: [
      'Predict which sector will outperform next quarter',
      'Find stocks with unusual insider buying patterns',
      'Show me correlation between Fed meetings and insider trades',
      'Which companies have the most insider selling?'
    ]
  },
  {
    category: 'Risk Analysis',
    queries: [
      'What are the biggest risks to my portfolio right now?',
      'Find stocks that crash when interest rates rise',
      'Show me political risks to tech sector',
      'Which of my holdings have regulatory exposure?'
    ]
  },
  {
    category: 'Strategy Building',
    queries: [
      'Build a portfolio that follows Warren Buffett strategy',
      'Create a hedge for my tech-heavy portfolio',
      'Find the best performing insider to copy',
      'Show me tax-efficient ways to rebalance'
    ]
  }
];

const NaturalLanguageQuery: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<QueryResult[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const processQuery = async (queryText: string) => {
    setIsProcessing(true);
    setShowSuggestions(false);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockResults: QueryResult[] = [
      {
        id: '1',
        type: 'insight',
        title: 'Tech CEO AI Stock Purchases Analysis',
        content: 'Found 12 tech CEOs who purchased AI-related stocks within 30 days of positive earnings. Jensen Huang (NVDA) leads with $15.2M in purchases, followed by Satya Nadella (MSFT) with $8.7M. Pattern shows 89% success rate with average 23% gains.',
        confidence: 94,
        sources: ['SEC Filings', 'Earnings Reports', 'Insider Trading Database'],
        actionable: true,
        relatedQueries: [
          'Show me their exact purchase dates and prices',
          'Which AI stocks are they buying now?',
          'What was their historical success rate?'
        ]
      },
      {
        id: '2',
        type: 'recommendation',
        title: 'Actionable Investment Opportunities',
        content: 'Based on this pattern, consider NVDA (current: $875, target: $950, 3-week timeframe) and MSFT (current: $412, target: $445, 6-week timeframe). Both show continued insider accumulation.',
        confidence: 87,
        sources: ['Pattern Recognition AI', 'Price Prediction Model'],
        actionable: true,
        relatedQueries: [
          'Set alerts for these stocks',
          'Show me risk analysis for these picks',
          'What are the downside scenarios?'
        ]
      }
    ];
    
    setResults(mockResults);
    setIsProcessing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      processQuery(query);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    processQuery(suggestion);
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // In real implementation, integrate with Web Speech API
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 font-orbitron">Natural Language Query</h2>
          <p className="text-cyan-300/80 mt-1">Ask anything about markets, insiders, or investments in plain English</p>
        </div>
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-purple-400 animate-pulse" />
          <span className="text-sm text-purple-400">AI Language Model Active</span>
        </div>
      </div>

      {/* Query Input */}
      <div className="glass-effect rounded-xl border border-cyan-500/30 p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask me anything... e.g., 'Show me all politicians who bought tech stocks before AI boom'"
              className="w-full pl-12 pr-16 py-4 futuristic-input rounded-lg text-cyan-100 placeholder-cyan-400/60 focus:outline-none text-lg"
            />
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`absolute right-12 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-colors ${
                isListening ? 'text-red-400 bg-red-500/20' : 'text-cyan-400 hover:text-cyan-300'
              }`}
            >
              <Mic className="h-5 w-5" />
            </button>
            <button
              type="submit"
              disabled={!query.trim() || isProcessing}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50"
            >
              <Zap className="h-5 w-5" />
            </button>
          </div>
          
          {isListening && (
            <div className="text-center py-2">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-red-500/20 border border-red-400/30 rounded-full">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                <span className="text-red-400 text-sm">Listening...</span>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Query Suggestions */}
      {showSuggestions && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-cyan-400 font-orbitron">Try These Queries</h3>
          {querySuggestions.map((category) => (
            <div key={category.category} className="glass-effect rounded-xl border border-cyan-500/30 p-4">
              <h4 className="text-md font-medium text-cyan-400 mb-3">{category.category}</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {category.queries.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-left p-3 bg-white/5 rounded-lg border border-cyan-500/20 hover:bg-white/10 hover:border-cyan-400/40 transition-all duration-200"
                  >
                    <span className="text-cyan-300/90 text-sm">{suggestion}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Processing State */}
      {isProcessing && (
        <div className="glass-effect rounded-xl border border-purple-500/30 p-8 text-center">
          <Brain className="h-12 w-12 text-purple-400 mx-auto mb-4 animate-pulse" />
          <h3 className="text-xl font-bold text-purple-400 mb-2 font-orbitron">AI Processing Your Query</h3>
          <p className="text-purple-300/80 mb-4">Analyzing 127 data sources and 2.3M data points...</p>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      )}

      {/* Query Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-cyan-400 font-orbitron">Query Results</h3>
          {results.map((result) => (
            <div key={result.id} className="glass-effect rounded-xl border border-cyan-500/30 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-cyan-400 font-orbitron mb-2">
                    {result.title}
                  </h4>
                  <div className="flex items-center space-x-4 text-sm text-cyan-400/60">
                    <span>Confidence: {result.confidence}%</span>
                    <span>•</span>
                    <span>{result.sources.length} sources</span>
                    {result.actionable && (
                      <>
                        <span>•</span>
                        <span className="text-green-400">Actionable</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <p className="text-cyan-300/90 mb-4 leading-relaxed">{result.content}</p>
              
              <div className="mb-4">
                <span className="text-sm font-medium text-cyan-400 block mb-2">Sources:</span>
                <div className="flex flex-wrap gap-2">
                  {result.sources.map((source) => (
                    <span
                      key={source}
                      className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-400/30"
                    >
                      {source}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <span className="text-sm font-medium text-cyan-400 block mb-2">Related Queries:</span>
                <div className="flex flex-wrap gap-2">
                  {result.relatedQueries.map((relatedQuery) => (
                    <button
                      key={relatedQuery}
                      onClick={() => handleSuggestionClick(relatedQuery)}
                      className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs border border-purple-400/30 hover:bg-purple-500/30 transition-colors"
                    >
                      {relatedQuery}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NaturalLanguageQuery;