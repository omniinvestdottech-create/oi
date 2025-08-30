// Advanced membership security and access control

export interface MembershipToken {
  userId: string;
  tier: 'none' | 'insider-glimpse' | 'market-navigator' | 'wealth-architect' | 'omniscient-elite';
  expiresAt: number;
  signature: string;
  features: string[];
  paymentVerified: boolean;
}

export interface SecureSession {
  sessionId: string;
  userId: string;
  membership: MembershipToken;
  createdAt: number;
  lastActivity: number;
  deviceFingerprint: string;
  ipAddress: string;
}

export class MembershipSecurityManager {
  private static instance: MembershipSecurityManager;
  private sessionKey: string | null = null;
  private membershipToken: MembershipToken | null = null;

  static getInstance(): MembershipSecurityManager {
    if (!MembershipSecurityManager.instance) {
      MembershipSecurityManager.instance = new MembershipSecurityManager();
    }
    return MembershipSecurityManager.instance;
  }

  async initializeSession(): Promise<boolean> {
    try {
      // Check for existing valid session
      const storedSession = localStorage.getItem('omni_secure_session');
      if (storedSession) {
        const session = JSON.parse(storedSession);
        const isValid = await this.validateSession(session);
        if (isValid) {
          this.membershipToken = session.membership;
          return true;
        }
      }
      
      // No valid session found
      this.clearSession();
      return false;
    } catch (error) {
      console.error('Session initialization failed:', error);
      this.clearSession();
      return false;
    }
  }

  async validateSession(session: any): Promise<boolean> {
    try {
      // Check session expiration
      if (Date.now() > session.expiresAt) {
        return false;
      }

      // Validate membership token signature
      const isValidSignature = await this.verifyTokenSignature(session.membership);
      if (!isValidSignature) {
        return false;
      }

      // Check device fingerprint for security
      const currentFingerprint = await this.generateDeviceFingerprint();
      if (session.deviceFingerprint !== currentFingerprint) {
        // Device changed - require re-authentication
        return false;
      }

      // Update last activity
      session.lastActivity = Date.now();
      localStorage.setItem('omni_secure_session', JSON.stringify(session));
      
      return true;
    } catch (error) {
      console.error('Session validation failed:', error);
      return false;
    }
  }

  async createSecureSession(membershipData: {
    tier: string;
    paymentId?: string;
    userId: string;
  }): Promise<boolean> {
    try {
      const deviceFingerprint = await this.generateDeviceFingerprint();
      const sessionId = this.generateSecureId();
      
      // Create membership token with signature
      const membershipToken: MembershipToken = {
        userId: membershipData.userId,
        tier: membershipData.tier as any,
        expiresAt: Date.now() + (365 * 24 * 60 * 60 * 1000), // 1 year
        signature: await this.signMembershipToken(membershipData),
        features: this.getTierFeatures(membershipData.tier),
        paymentVerified: !!membershipData.paymentId
      };

      const session: SecureSession = {
        sessionId,
        userId: membershipData.userId,
        membership: membershipToken,
        createdAt: Date.now(),
        lastActivity: Date.now(),
        deviceFingerprint,
        ipAddress: await this.getClientIP()
      };

      // Store encrypted session
      const encryptedSession = await this.encryptSession(session);
      localStorage.setItem('omni_secure_session', encryptedSession);
      
      this.membershipToken = membershipToken;
      return true;
    } catch (error) {
      console.error('Failed to create secure session:', error);
      return false;
    }
  }

  hasFeatureAccess(requiredTier: string): boolean {
    if (!this.membershipToken) {
      return false;
    }

    const tierLevels = {
      'none': 0,
      'insider-glimpse': 1,
      'market-navigator': 2,
      'wealth-architect': 3,
      'omniscient-elite': 4
    };

    const userLevel = tierLevels[this.membershipToken.tier];
    const requiredLevel = tierLevels[requiredTier as keyof typeof tierLevels];

    // Additional security checks
    if (!this.membershipToken.paymentVerified && this.membershipToken.tier !== 'insider-glimpse') {
      return false;
    }

    if (Date.now() > this.membershipToken.expiresAt) {
      this.clearSession();
      return false;
    }

    return userLevel >= requiredLevel;
  }

  getCurrentTier(): string {
    return this.membershipToken?.tier || 'none';
  }

  isPaymentVerified(): boolean {
    return this.membershipToken?.paymentVerified || false;
  }

  clearSession(): void {
    localStorage.removeItem('omni_secure_session');
    localStorage.removeItem('user-membership');
    this.membershipToken = null;
    this.sessionKey = null;
  }

  private async generateDeviceFingerprint(): Promise<string> {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('OmniInvest Security', 2, 2);
    }

    const fingerprint = {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      screen: `${screen.width}x${screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      canvas: canvas.toDataURL(),
      webgl: this.getWebGLFingerprint(),
      hardwareConcurrency: navigator.hardwareConcurrency,
      deviceMemory: (navigator as any).deviceMemory || 0,
    };

    const fingerprintString = JSON.stringify(fingerprint);
    const encoder = new TextEncoder();
    const data = encoder.encode(fingerprintString);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  private getWebGLFingerprint(): string {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) return 'no-webgl';
    
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return 'no-debug-info';
    
    const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
    const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    
    return `${vendor}~${renderer}`;
  }

  private async signMembershipToken(membershipData: any): Promise<string> {
    // In production, this would be signed by your backend server
    const data = JSON.stringify(membershipData) + Date.now();
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  private async verifyTokenSignature(token: MembershipToken): Promise<boolean> {
    // In production, verify signature against server
    // For demo purposes, check if signature exists and is reasonable length
    return token.signature && token.signature.length === 64;
  }

  private getTierFeatures(tier: string): string[] {
    const features = {
      'insider-glimpse': ['basic-tracking', 'limited-education'],
      'market-navigator': ['full-tracking', 'ai-insights', 'portfolio-sim', 'education', 'forums'],
      'wealth-architect': ['advanced-ai', 'risk-radar', 'alt-assets', 'scorecards', 'smart-feeds'],
      'omniscient-elite': ['quantum-ai', 'global-intel', 'exclusive-content', 'api-access', 'concierge']
    };
    
    const tierFeatures = features[tier as keyof typeof features] || [];
    const lowerTiers = Object.keys(features).slice(0, Object.keys(features).indexOf(tier) + 1);
    
    return lowerTiers.reduce((acc, t) => {
      return [...acc, ...features[t as keyof typeof features]];
    }, [] as string[]);
  }

  private generateSecureId(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  private async getClientIP(): Promise<string> {
    try {
      // In production, get from server
      return 'client-ip-hidden';
    } catch {
      return 'unknown';
    }
  }

  private async encryptSession(session: SecureSession): Promise<string> {
    // For demo purposes, just JSON stringify
    // In production, encrypt with server key
    return JSON.stringify(session);
  }
}

// Rate limiting for security
export class SecurityRateLimiter {
  private static attempts: Map<string, number[]> = new Map();

  static checkRateLimit(action: string, maxAttempts: number = 5, windowMs: number = 300000): boolean {
    const now = Date.now();
    const windowStart = now - windowMs;
    const key = `${action}_${this.getClientIdentifier()}`;
    
    if (!this.attempts.has(key)) {
      this.attempts.set(key, []);
    }

    const userAttempts = this.attempts.get(key)!;
    
    // Remove old attempts outside the window
    const validAttempts = userAttempts.filter(timestamp => timestamp > windowStart);
    
    if (validAttempts.length >= maxAttempts) {
      return false;
    }

    validAttempts.push(now);
    this.attempts.set(key, validAttempts);
    return true;
  }

  private static getClientIdentifier(): string {
    // Combine multiple factors for identification
    return btoa(`${navigator.userAgent}_${screen.width}x${screen.height}_${navigator.language}`);
  }
}

// Feature access validator
export const validateFeatureAccess = (feature: string, requiredTier: string): boolean => {
  const security = MembershipSecurityManager.getInstance();
  
  // Check basic tier access
  if (!security.hasFeatureAccess(requiredTier)) {
    console.warn(`Access denied: ${feature} requires ${requiredTier} tier`);
    return false;
  }

  // Check payment verification for paid tiers
  if (requiredTier !== 'insider-glimpse' && !security.isPaymentVerified()) {
    console.warn(`Access denied: ${feature} requires payment verification`);
    return false;
  }

  // Rate limiting for sensitive features
  if (['quantum-ai', 'api-access', 'exclusive-data'].includes(feature)) {
    if (!SecurityRateLimiter.checkRateLimit(feature, 10, 60000)) {
      console.warn(`Rate limit exceeded for feature: ${feature}`);
      return false;
    }
  }

  return true;
};

// Secure component wrapper