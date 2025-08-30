import React, { useState } from 'react';
import { 
  Shield, 
  TrendingUp, 
  Brain, 
  Eye, 
  Star, 
  CheckCircle, 
  ArrowRight, 
  Play,
  Users,
  Zap,
  Crown,
  Lock,
  Globe,
  Award,
  Target,
  Rocket,
  DollarSign,
  Clock,
  AlertTriangle,
  Mail,
  Gift,
  Download
} from 'lucide-react';

interface SalesFunnelProps {
  onStartDemo: () => void;
  onUpgrade: (tier: string) => void;
}

const SalesFunnel: React.FC<SalesFunnelProps> = ({ onStartDemo, onUpgrade }) => {
  const [email, setEmail] = useState('');
  const [currentStep, setCurrentStep] = useState<'hero' | 'problem' | 'solution' | 'demo-cta' | 'pricing'>('hero');
  const [emailCaptured, setEmailCaptured] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmailCaptured(true);
      // In real implementation, integrate with ConvertKit/Mailchimp
      console.log('Email captured:', email);
      setTimeout(() => setCurrentStep('demo-cta'), 1000);
    }
  };

  const scrollToSection = (section: string) => {
    setCurrentStep(section as any);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10"></div>
        <div className="absolute inset-0 data-grid opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="text-center">
            {/* Urgency Banner */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-red-500/20 border border-red-400/30 rounded-full mb-8 animate-pulse">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <span className="text-red-400 font-medium">🔥 LIMITED TIME: Founder's Pricing - 75% OFF!</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 font-orbitron">
              Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Nancy Pelosi's</span> Trades
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Our AI predicted Tesla's <span className="text-green-400 font-bold">45% gain</span> and tracks 
              <span className="text-cyan-400 font-semibold"> politicians who beat the market by 12%</span>. 
              Get the same intelligence as Wall Street at 1% of the cost.
            </p>

            {/* Social Proof Numbers */}
            <div className="flex items-center justify-center space-x-8 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 font-orbitron">+45%</div>
                <div className="text-sm text-gray-400">Tesla Gain We Predicted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 font-orbitron">+28%</div>
                <div className="text-sm text-gray-400">Following Pelosi's Trades</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400 font-orbitron">$99</div>
                <div className="text-sm text-gray-400">vs $24,000 Bloomberg</div>
              </div>
            </div>

            {/* Email Capture */}
            {!emailCaptured ? (
              <div className="max-w-md mx-auto mb-8">
                <div className="p-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-xl">
                  <div className="text-center mb-4">
                    <Gift className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                    <h3 className="text-xl font-bold text-white mb-2">Get Free Insider Trading Secrets</h3>
                    <p className="text-gray-300 text-sm">
                      Join 50,000+ investors getting exclusive insights
                    </p>
                  </div>

                  <form onSubmit={handleEmailSubmit} className="space-y-3">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-12 pr-4 py-3 futuristic-input rounded-lg text-cyan-100 placeholder-gray-300 focus:outline-none"
                        required
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Download className="h-5 w-5" />
                      <span>Get Free Insider Secrets</span>
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="max-w-md mx-auto mb-8">
                <div className="p-6 bg-green-500/20 border border-green-400/30 rounded-xl text-center">
                  <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-400 mb-2">Check Your Email!</h3>
                  <p className="text-green-300">Your free insider trading secrets are on the way.</p>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-6">
              <button
                onClick={onStartDemo}
                className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Play className="h-6 w-6" />
                <span>Watch Live Demo</span>
              </button>
              
              <button
                onClick={() => scrollToSection('pricing')}
                className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Rocket className="h-6 w-6" />
                <span>Get Lifetime Access - 75% OFF</span>
              </button>
            </div>

            <p className="text-sm text-gray-400 mt-6">
              🔒 No credit card required for demo • 💰 30-day money-back guarantee
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-gradient-to-r from-red-500/10 to-orange-500/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-orbitron">The Problem: You're Trading Blind</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              While billionaires and politicians make millions from insider information, retail investors are left in the dark.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 glass-effect rounded-xl border border-red-400/30">
              <DollarSign className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">Bloomberg Terminal: $24,000/year</h3>
              <p className="text-gray-300">Only Wall Street elites can afford professional-grade tools.</p>
            </div>
            
            <div className="text-center p-8 glass-effect rounded-xl border border-red-400/30">
              <Clock className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">Information Arrives Too Late</h3>
              <p className="text-gray-300">By the time you hear about it, the smart money already moved.</p>
            </div>
            
            <div className="text-center p-8 glass-effect rounded-xl border border-red-400/30">
              <Target className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">No Insider Intelligence</h3>
              <p className="text-gray-300">You can't see what politicians and billionaires are really buying.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-orbitron">The Solution: Elite Intelligence for Everyone</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              OmniInvest gives you the same intelligence as Wall Street professionals at 1% of the cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: 'Real-Time Insider Tracking',
                description: 'Track insider trades from politicians like Nancy Pelosi and billionaires like Elon Musk in real-time',
                color: 'from-green-500 to-blue-500'
              },
              {
                icon: Brain,
                title: 'AI-Powered Predictions',
                description: 'AI that predicted Tesla\'s 45% gain and warned of the March 2022 crash',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: TrendingUp,
                title: '"What If I Followed?" Simulator',
                description: 'See exactly how much you would have made following Warren Buffett or Nancy Pelosi',
                color: 'from-yellow-500 to-orange-500'
              },
              {
                icon: Shield,
                title: 'Bank-Level Security',
                description: 'Zero-knowledge encryption - we literally cannot see your data even if we wanted to',
                color: 'from-red-500 to-pink-500'
              },
              {
                icon: Users,
                title: 'Elite Community',
                description: 'Join 50,000+ investors including former hedge fund managers and Wall Street pros',
                color: 'from-blue-500 to-purple-500'
              },
              {
                icon: Zap,
                title: 'Smart Alerts',
                description: 'Get notified within minutes when Elon buys Tesla or politicians make unusual trades',
                color: 'from-cyan-500 to-blue-500'
              }
            ].map((feature, index) => (
              <div key={index} className="group p-6 glass-effect rounded-xl border border-white/20 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:animate-pulse`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-orbitron">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo CTA Section */}
      <section id="demo-cta" className="py-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-orbitron">See It In Action</h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience the power of elite investment intelligence with our interactive demo
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="text-lg font-bold text-white mb-2">Live Data</h3>
              <p className="text-gray-300">Real insider trades happening right now</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="text-lg font-bold text-white mb-2">AI Analysis</h3>
              <p className="text-gray-300">See our AI predict market movements</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="text-lg font-bold text-white mb-2">Profit Potential</h3>
              <p className="text-gray-300">Discover how much you could have made</p>
            </div>
          </div>

          <button
            onClick={onStartDemo}
            className="px-12 py-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse"
          >
            🚀 Launch Interactive Demo
          </button>

          <p className="text-sm text-gray-400 mt-4">
            No signup required • Full platform access • 3-minute experience
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-r from-green-500/10 to-blue-500/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 font-orbitron">Founder's Lifetime Pricing</h2>
            <p className="text-xl text-gray-300 mb-8">Get lifetime access at 75% off. Limited time offer!</p>
            
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-green-500/20 border border-green-400/30 rounded-full">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-medium">30-Day Money-Back Guarantee</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                id: 'market-navigator',
                name: 'Market Navigator',
                originalPrice: 348,
                salePrice: 99,
                savings: 249,
                features: [
                  'Track 100+ elite investors',
                  'AI market insights',
                  'Portfolio simulator',
                  'Educational hub access',
                  'Community forum access',
                  'Email alerts',
                  'Mobile app access',
                  'Lifetime updates'
                ],
                badge: 'BEST VALUE',
                color: 'from-blue-500 to-blue-600'
              },
              {
                id: 'wealth-architect',
                name: 'Wealth Architect',
                originalPrice: 1188,
                salePrice: 299,
                savings: 889,
                features: [
                  'Everything in Market Navigator',
                  'Track 500+ elite investors',
                  'Advanced AI analytics',
                  'Risk radar system',
                  'Alternative assets tracking',
                  'Influencer scorecards',
                  'Real-time notifications',
                  'Priority support',
                  'Exclusive webinars',
                  'API access'
                ],
                badge: 'MOST POPULAR',
                color: 'from-purple-500 to-purple-600',
                popular: true
              },
              {
                id: 'omniscient-elite',
                name: 'Omniscient Elite',
                originalPrice: 3588,
                salePrice: 999,
                savings: 2589,
                features: [
                  'Everything in Wealth Architect',
                  'Unlimited insider tracking',
                  'Quantum AI analysis',
                  'Crowd wisdom portfolios',
                  'AI decision journal',
                  'White-glove concierge',
                  'Exclusive alpha insights',
                  'Direct expert access',
                  'Custom API access',
                  'Revenue sharing opportunities'
                ],
                badge: 'ULTIMATE',
                color: 'from-yellow-400 to-orange-500'
              }
            ].map((tier) => (
              <div
                key={tier.id}
                className={`relative p-8 rounded-xl border transition-all duration-300 cursor-pointer ${
                  tier.popular
                    ? 'border-cyan-400/50 bg-gradient-to-b from-cyan-500/20 to-blue-500/20 scale-105 shadow-2xl'
                    : 'border-white/20 glass-effect hover:border-cyan-400/30 hover:scale-102'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold rounded-full">
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4 font-orbitron">{tier.name}</h3>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-4xl font-bold text-cyan-400 font-orbitron">${tier.salePrice}</span>
                      <span className="text-lg text-gray-400 line-through">${tier.originalPrice}</span>
                    </div>
                    <div className="text-green-400 font-semibold">Save ${tier.savings} (Lifetime Deal)</div>
                    <div className="text-sm text-gray-400">One-time payment • No monthly fees ever</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onUpgrade(tier.id)}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 bg-gradient-to-r ${tier.color} text-white hover:shadow-2xl transform hover:scale-105`}
                >
                  Get Lifetime Access
                </button>

                <div className="text-center mt-4">
                  <span className="text-xs text-gray-400">Secure payment • Instant access</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-300 mb-4">🔒 Secure payment • 💳 All major cards • 🌍 Available worldwide</p>
            <p className="text-sm text-gray-400">Questions? Email hello@omniinvest.com</p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-gradient-to-r from-slate-900/50 to-blue-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-6 font-orbitron">Trusted by 50,000+ Investors</h3>
            
            <div className="flex items-center justify-center mb-8">
              <div className="flex -space-x-2">
                {['JD', 'SM', 'KL', 'RT', 'MN', 'AB', 'CD', 'EF'].map((avatar, index) => (
                  <div
                    key={index}
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border-2 border-white flex items-center justify-center"
                  >
                    <span className="text-sm font-bold text-white">{avatar}</span>
                  </div>
                ))}
              </div>
              <div className="ml-4 text-left">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="text-white font-semibold ml-2">4.9/5</span>
                </div>
                <div className="text-sm text-gray-400">From 12,847+ verified users</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 glass-effect rounded-xl border border-green-400/30">
                <Award className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-white mb-2">Bank-Level Security</h4>
                <p className="text-gray-300 text-sm">256-bit encryption and zero-knowledge architecture</p>
              </div>
              
              <div className="text-center p-6 glass-effect rounded-xl border border-blue-400/30">
                <Star className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-white mb-2">30-Day Guarantee</h4>
                <p className="text-gray-300 text-sm">Full refund if you're not completely satisfied</p>
              </div>
              
              <div className="text-center p-6 glass-effect rounded-xl border border-purple-400/30">
                <Users className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-white mb-2">24/7 Support</h4>
                <p className="text-gray-300 text-sm">Expert help whenever you need it</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-cyan-500/20 to-purple-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-orbitron">Ready to Invest Like the Elite?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands who are already making smarter decisions with insider intelligence.
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-6 mb-8">
            <button
              onClick={onStartDemo}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              🎯 Try Free Demo First
            </button>
            
            <button
              onClick={() => scrollToSection('pricing')}
              className="px-12 py-6 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110"
            >
              💎 Get Lifetime Access Now
            </button>
          </div>

          <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>30-Day Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>Worldwide Access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SalesFunnel;