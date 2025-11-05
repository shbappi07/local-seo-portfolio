import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, TrendingUp, MapPin, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">📍</span>
            </div>
            <span className="font-bold text-lg text-foreground">LocalSEO Pro</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link href="/services" className="text-foreground hover:text-accent transition-colors">Services</Link>
            <Link href="/case-studies" className="text-foreground hover:text-accent transition-colors">Case Studies</Link>
            <Link href="/pricing" className="text-foreground hover:text-accent transition-colors">Pricing</Link>
            <Link href="/contact">
              <Button className="bg-accent hover:bg-orange-600 text-white">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white to-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                Rank Your Local Business <span className="text-accent">Higher</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Get more customers from Google Search and Google Maps. We help local businesses dominate their local market with proven SEO strategies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-accent hover:bg-orange-600 text-white px-8 py-6 text-lg">
                    Start Your Free Audit <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="outline" className="px-8 py-6 text-lg">
                    View Case Studies
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-gray-500 mt-6">✓ No credit card required • ✓ Takes 10 minutes • ✓ Actionable insights</p>
            </div>
            <div className="bg-gradient-to-br from-accent to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <TrendingUp className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">Average 3x Traffic Increase</h3>
                    <p className="text-orange-100">Within 6 months</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">Local Domination</h3>
                    <p className="text-orange-100">Rank #1 in your service area</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Star className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">Proven Results</h3>
                    <p className="text-orange-100">50+ local businesses served</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awareness Stage: Why Local SEO Matters */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Local SEO Matters</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Most local businesses are losing customers to competitors who rank higher on Google. Here's what you're missing:
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔍",
                title: "76% of Local Searches Lead to Visits",
                description: "People searching for services in your area are ready to buy. If you're not showing up, they're going to your competitors."
              },
              {
                icon: "📱",
                title: "Mobile Search Dominates",
                description: "Most local searches happen on mobile devices. Your website needs to be optimized for customers on-the-go."
              },
              {
                icon: "⭐",
                title: "Google My Business is Critical",
                description: "Your GMB profile appears in 50% of local searches. A poorly optimized profile costs you leads every day."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-8 border border-gray-200 hover:border-accent hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Are You Losing Customers? Check These Signs
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              "Your competitors rank higher than you on Google",
              "You're not showing up in Google Maps results",
              "Your Google My Business profile is incomplete",
              "You're getting few calls or inquiries from Google",
              "Your website isn't mobile-friendly",
              "You have negative reviews hurting your reputation"
            ].map((problem, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-white p-6 rounded-lg border border-gray-200">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-gray-700">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            How We Help Local Businesses Rank Higher
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Audit",
                description: "We analyze your current ranking, competitors, and opportunities"
              },
              {
                step: "2",
                title: "Optimize",
                description: "We optimize your website, GMB profile, and local citations"
              },
              {
                step: "3",
                title: "Build",
                description: "We build quality local links and manage your reputation"
              },
              {
                step: "4",
                title: "Track",
                description: "We monitor rankings and provide monthly reports"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent to-orange-600">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Dominate Your Local Market?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Get a free local SEO audit and discover exactly what's holding you back from ranking higher.
          </p>
          <Link href="/contact">
            <Button className="bg-white text-accent hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              Get Your Free Audit Today <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">LocalSEO Pro</h4>
              <p className="text-sm">Helping local businesses rank higher and get more customers from Google.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/services" className="hover:text-accent">All Services</Link></li>
                <li><Link href="/services" className="hover:text-accent">Google My Business</Link></li>
                <li><Link href="/services" className="hover:text-accent">Local SEO</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/case-studies" className="hover:text-accent">Case Studies</Link></li>
                <li><Link href="/pricing" className="hover:text-accent">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <p className="text-sm">Email: hello@localseopro.com</p>
              <p className="text-sm">Phone: (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2024 LocalSEO Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
