import React, { useState, useEffect } from 'react';
import { Suspense } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import LazyWrapper from './components/LazyWrapper';
import ServiceWorkerManager from './components/ServiceWorkerManager';
import PerformanceMonitor from './components/PerformanceMonitor';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InsiderTracking from './components/InsiderTracking';
import Portfolio from './components/Portfolio';
import AIAnalytics from './components/AIAnalytics';
import Education from './components/Education';
import Settings from './components/Settings';
import Disclaimer from './components/Disclaimer';
import MembershipTiers from './components/membership/MembershipTiers';
import ForumCategories from './components/forums/ForumCategories';
import PaymentGateway from './components/payment/PaymentGateway';
import SalesFunnel from './components/sales/SalesFunnel';
import DemoSection from './components/sales/DemoSection';
import { setupCSP, SessionManager, AuditLogger } from './utils/security';
import { MembershipSecurityManager, validateFeatureAccess } from './utils/membershipSecurity';
import { useLocalStorage } from './hooks/useLocalStorage';

// Lazy load advanced components for better performance
const SmartFeeds = React.lazy(() => import('./components/advanced/SmartFeeds'));
const InfluencerScorecards = React.lazy(() => import('./components/advanced/InfluencerScorecards'));
const RiskRadar = React.lazy(() => import('./components/advanced/RiskRadar'));
const CrowdWisdom = React.lazy(() => import('./components/advanced/CrowdWisdom'));
const AlternativeAssets = React.lazy(() => import('./components/advanced/AlternativeAssets'));
const AIDecisionJournal = React.lazy(() => import('./components/advanced/AIDecisionJournal'));
const ProbableCause = React.lazy(() => import('./components/advanced/ProbableCause'));
const PredictiveAnalytics = React.lazy(() => import('./components/advanced/PredictiveAnalytics'));
const ExclusiveDataSources = React.lazy(() => import('./components/advanced/ExclusiveDataSources'));
const SocialTradingHub = React.lazy(() => import('./components/advanced/SocialTradingHub'));
const AutomationEngine = React.lazy(() => import('./components/advanced/AutomationEngine'));
const ExclusiveContent = React.lazy(() => import('./components/advanced/ExclusiveContent'));
const QuantumAI = React.lazy(() => import('./components/advanced/QuantumAI'));
const PersonalAI = React.lazy(() => import('./components/advanced/PersonalAI'));
const GlobalIntelligence = React.lazy(() => import('./components/advanced/GlobalIntelligence'));
const AdvancedVisualization = React.lazy(() => import('./components/advanced/AdvancedVisualization'));
const BehavioralAnalytics = React.lazy(() => import('./components/advanced/BehavioralAnalytics'));
const MarketMicrostructure = React.lazy(() => import('./components/advanced/MarketMicrostructure'));
const APIEcosystem = React.lazy(() => import('./components/advanced/APIEcosystem'));

// Initialize security on app start
if (typeof window !== 'undefined') {
  setupCSP();
}

type ActiveTab = 'sales-funnel' | 'demo' | 'dashboard' | 'insider-tracking' | 'portfolio' | 'ai-analytics' | 'education' | 'settings' | 'smart-feeds' | 'scorecards' | 'risk-radar' | 'crowd-wisdom' | 'alternative-assets' | 'ai-journal' | 'probable-cause' | 'predictive-analytics' | 'exclusive-data' | 'social-trading' | 'automation' | 'exclusive-content' | 'membership' | 'forums' | 'payment' | 'quantum-ai' | 'personal-ai' | 'global-intelligence' | 'advanced-viz' | 'behavioral-analytics' | 'market-microstructure' | 'api-ecosystem';

interface UserMembership {
  tier: 'none' | 'insider-glimpse' | 'market-navigator' | 'wealth-architect' | 'omniscient-elite';
  hasAccess: boolean;
  trialEndsAt?: string;
}
function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('sales-funnel');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [disclaimerAccepted, setDisclaimerAccepted] = useLocalStorage('disclaimer-accepted', false);
  const [userMembership, setUserMembership] = useLocalStorage<UserMembership>('user-membership', {
    tier: 'none',
    hasAccess: false
  });
  const [selectedTier, setSelectedTier] = useState(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [securityManager] = useState(() => MembershipSecurityManager.getInstance());

  // Initialize secure session on app start
  useEffect(() => {
    const initializeSecurity = async () => {
      const hasValidSession = await securityManager.initializeSession();
      if (hasValidSession) {
        setUserMembership({
          tier: securityManager.getCurrentTier() as any,
          hasAccess: true
        });
      }
    };
    
    initializeSecurity();
  }, [securityManager]);

  // Security event logging
  const handleTabChange = (tab: ActiveTab) => {
    AuditLogger.log('navigation', { from: activeTab, to: tab });
    setActiveTab(tab);
  };

  const hasFeatureAccess = (requiredTier: string): boolean => {
    return securityManager.hasFeatureAccess(requiredTier);
  };

  const handleUpgrade = async (tier: string) => {
    setSelectedTier(tier);
    setActiveTab('payment');
  };

  const handlePaymentSuccess = async (paymentData: any) => {
    // Create secure session with payment verification
    const success = await securityManager.createSecureSession({
      tier: selectedTier as string,
      paymentId: paymentData.transactionId,
      userId: paymentData.userId || 'user_' + Date.now()
    });
    
    if (success) {
      setUserMembership({
        tier: selectedTier as any,
        hasAccess: true
      });
      AuditLogger.log('membership_upgraded', { tier: selectedTier, paymentId: paymentData.transactionId });
    }
    
    setActiveTab('dashboard');
  };
  if (!disclaimerAccepted) {
    return <Disclaimer onAccept={() => setDisclaimerAccepted(true)} />;
  }

  // Show sales funnel for non-members
  if (!userMembership.hasAccess && activeTab !== 'demo' && activeTab !== 'payment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <SalesFunnel 
          onStartDemo={() => setActiveTab('demo')}
          onUpgrade={handleUpgrade}
        />
      </div>
    );
  }

  // Show demo section
  if (activeTab === 'demo') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <DemoSection 
          onUpgrade={handleUpgrade}
          onBackToSales={() => setActiveTab('sales-funnel')}
        />
      </div>
    );
  }
  const renderContent = () => {
    switch (activeTab) {
      case 'sales-funnel':
        return <SalesFunnel onStartDemo={() => setActiveTab('demo')} onUpgrade={handleUpgrade} />;
      case 'demo':
        return <DemoSection onUpgrade={handleUpgrade} onBackToSales={() => setActiveTab('sales-funnel')} />;
      case 'dashboard':
        return hasFeatureAccess('insider-glimpse') ? <Dashboard /> : <div>Upgrade Required</div>;
      case 'insider-tracking':
        return hasFeatureAccess('market-navigator') ? <InsiderTracking /> : <div>Upgrade Required</div>;
      case 'portfolio':
        return hasFeatureAccess('insider-glimpse') ? <Portfolio /> : <div>Upgrade Required</div>;
      case 'ai-analytics':
        return hasFeatureAccess('market-navigator') ? <AIAnalytics /> : <div>Upgrade Required</div>;
      case 'education':
        return hasFeatureAccess('insider-glimpse') ? <Education /> : <div>Upgrade Required</div>;
      case 'settings':
        return <Settings />;
      case 'smart-feeds':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><SmartFeeds /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'scorecards':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><InfluencerScorecards /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'risk-radar':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><RiskRadar /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'crowd-wisdom':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><CrowdWisdom /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'alternative-assets':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><AlternativeAssets /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'ai-journal':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><AIDecisionJournal /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'probable-cause':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><ProbableCause /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'predictive-analytics':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><PredictiveAnalytics /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'exclusive-data':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><ExclusiveDataSources /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'social-trading':
        return hasFeatureAccess('market-navigator') ? <LazyWrapper><SocialTradingHub /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'automation':
        return hasFeatureAccess('wealth-architect') ? <LazyWrapper><AutomationEngine /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'exclusive-content':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><ExclusiveContent /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'membership':
        return <MembershipTiers />;
      case 'forums':
        return hasFeatureAccess('insider-glimpse') ? <ForumCategories /> : <div>Upgrade Required</div>;
      case 'payment':
        return selectedTier ? (
          <PaymentGateway 
            selectedTier={selectedTier}
            billingCycle={billingCycle}
            onPaymentSuccess={handlePaymentSuccess}
            onCancel={() => setActiveTab('membership')}
          />
        ) : <MembershipTiers />;
      case 'quantum-ai':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><QuantumAI /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'personal-ai':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><PersonalAI /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'global-intelligence':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><GlobalIntelligence /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'advanced-viz':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><AdvancedVisualization /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'behavioral-analytics':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><BehavioralAnalytics /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'market-microstructure':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><MarketMicrostructure /></LazyWrapper> : <div>Upgrade Required</div>;
      case 'api-ecosystem':
        return hasFeatureAccess('omniscient-elite') ? <LazyWrapper><APIEcosystem /></LazyWrapper> : <div>Upgrade Required</div>;
      default:
        return <Dashboard />;
    }
  };

  // Show full app for members
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Futuristic background effects */}
        <div className="fixed inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-magenta-500/10"></div>
          <div className="absolute inset-0 data-grid"></div>
        </div>
        
        {/* Animated background particles */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-magenta-400 rounded-full animate-pulse opacity-40 animation-delay-1000"></div>
          <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse opacity-50 animation-delay-2000"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-green-400 rounded-full animate-pulse opacity-30 animation-delay-3000"></div>
        </div>
        
        <Header 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        
        <div className="flex pt-16">
          <Sidebar 
            isOpen={sidebarOpen}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onClose={() => setSidebarOpen(false)}
          />
          
          <main className={`flex-1 transition-all duration-300 relative z-10 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
            <div className="p-4 lg:p-6">
              <Suspense fallback={
                <div className="flex items-center justify-center h-64">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin"></div>
                    <span className="text-cyan-400 font-orbitron">Loading...</span>
                  </div>
                </div>
              }>
                {renderContent()}
              </Suspense>
            </div>
          </main>
        </div>
        
        <ServiceWorkerManager />
        {process.env.NODE_ENV === 'development' && <PerformanceMonitor />}
      </div>
    </ErrorBoundary>
  );
}

export default App;