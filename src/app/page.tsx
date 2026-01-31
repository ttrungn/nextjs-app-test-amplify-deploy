import {
  Sparkles,
  TrendingUp,
  Bot,
  BarChart3,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Target,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { checkLoggedIn } from '@/utils/auth';

export default async function Home() {
  const isLoggedIn = await checkLoggedIn();
  console.log('User logged in:', isLoggedIn);
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <span className="text-xl font-display font-bold text-foreground">
                Omnivestor
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Features
              </a>
              <a
                href="#markets"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Markets
              </a>
              <a
                href="#about"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                About
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Button asChild>
                <Link href="/auth/sign-in">
                  {isLoggedIn ? 'Dashboard' : 'Get Started for Free'}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">
                AI-Powered Investment Platform
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              Invest Smarter with <span className="text-primary">AI</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Omnivestor is a multi-asset investment platform powered by AI and
              automated trading.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto mb-10">
              Make data-driven decisions instead of emotional ones. From stocks
              and crypto to forex — everything in{' '}
              <strong>one unified ecosystem</strong>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="min-w-[180px]">
                {isLoggedIn ? 'Dashboard' : 'Get Started for Free'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="min-w-[180px]">
                View Live Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-8 text-center">
            The Problem Investors Face
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-destructive text-sm">✗</span>
              </div>
              <p className="text-muted-foreground">
                Lose money because of emotional decisions
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-destructive text-sm">✗</span>
              </div>
              <p className="text-muted-foreground">
                Lack time to monitor the market 24/7
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-destructive text-sm">✗</span>
              </div>
              <p className="text-muted-foreground">
                Have data but don&apos;t know how to analyze it
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-destructive text-sm">✗</span>
              </div>
              <p className="text-muted-foreground">
                Trade manually without discipline or consistency
              </p>
            </div>
          </div>
          <p className="text-center text-lg font-semibold text-foreground">
            <strong>Omnivestor is built to solve these exact problems.</strong>
          </p>
        </div>
      </section>

      {/* What Is Omnivestor Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-6">
            What Is Omnivestor?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            <strong>Omnivestor</strong> is an intelligent investment advisory
            and trading platform that combines:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-lg border border-border bg-card">
              <Bot className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold text-foreground mb-2">
                Artificial Intelligence
              </h3>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card">
              <Zap className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold text-foreground mb-2">
                Automated Trading
              </h3>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card">
              <BarChart3 className="h-8 w-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold text-foreground mb-2">
                Portfolio Management
              </h3>
            </div>
          </div>
          <p className="text-lg text-foreground">
            Helping investors become{' '}
            <strong>
              more consistent, more disciplined, and more profitable
            </strong>
            .
          </p>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Core Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to invest smarter
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-card-foreground mb-3">
                  🤖 AI Trading & AI Advisor
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Real-time market data analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      AI-powered <strong>Buy / Sell / Hold</strong> signals
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      Personalized recommendations based on your risk profile
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-card-foreground mb-3">
                  ⚙️ Automated Trading (Algo Trading)
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Connect securely to exchanges via API</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      Fully automated: Order execution, Stop-loss, Take-profit
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Strategy backtesting with historical data</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-card-foreground mb-3">
                  📊 Advanced Prediction & Analytics
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Short, medium, and long-term price forecasts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      AI detection of breakouts, trend reversals, chart patterns
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Confidence scoring for every signal</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-card-foreground mb-3">
                  💼 Smart Portfolio Management
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      Track all assets in <strong>one unified dashboard</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>
                      Visual analytics: Profit & loss, Drawdown, Risk exposure
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>Real-time alerts via email, app, or webhook</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Multi-Market Section */}
      <section id="markets" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-8 text-center">
            Multi-Market, One Platform
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-center">
            Omnivestor supports multiple asset classes:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-border bg-card text-center">
              <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Stocks & Indices</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-center">
              <Zap className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Cryptocurrencies</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-center">
              <BarChart3 className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Forex</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-center">
              <Target className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Commodities</p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-center col-span-2 md:col-span-1">
              <Sparkles className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">
                Coming soon: ETFs, DeFi, Funds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is It For Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-8 text-center">
            Who Is It For?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-2">
                Individual Investors
              </h3>
              <p className="text-muted-foreground text-sm">
                Beginner → Advanced
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-2">
                Professional Traders
              </h3>
              <p className="text-muted-foreground text-sm">
                Advanced trading strategies
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-2">
                Quantitative Analysts
              </h3>
              <p className="text-muted-foreground text-sm">
                Developers & Analysts
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-2">
                Investment Teams
              </h3>
              <p className="text-muted-foreground text-sm">
                Small funds & teams
              </p>
            </div>
          </div>
          <p className="text-center text-lg text-foreground">
            Whether you are just starting out or managing complex strategies,{' '}
            <strong>Omnivestor scales with you</strong>.
          </p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-8 text-center">
            Why Choose Omnivestor?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Data-driven decision making
                </h3>
                <p className="text-sm text-muted-foreground">
                  Make informed choices based on real data
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Target className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Reduced emotional trading
                </h3>
                <p className="text-sm text-muted-foreground">
                  Let AI handle the emotions
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Full automation & discipline
                </h3>
                <p className="text-sm text-muted-foreground">
                  Consistent execution 24/7
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BarChart3 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Transparent performance metrics
                </h3>
                <p className="text-sm text-muted-foreground">
                  Track everything clearly
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Message Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-2xl border border-border bg-card">
            <p className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4">
              Invest smarter, not harder.
            </p>
            <p className="text-xl text-muted-foreground">
              From data to decision. From decision to profit.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            Ready to invest the smart way?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Create a free account or explore the demo dashboard. No credit card
            required. Cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="min-w-[200px]">
              Create a Free Account
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="min-w-[200px]">
              Explore the Demo Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="font-display font-semibold text-foreground">
                Omnivestor
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Omnivestor. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
