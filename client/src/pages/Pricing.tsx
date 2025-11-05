import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$25",
      period: "/month",
      description: "Perfect for new businesses just starting with local SEO",
      popular: false,
      features: [
        "GMB profile audit",
        "Basic GMB optimization",
        "5 local citations",
        "Monthly ranking report",
        "Email support",
        "1 location"
      ],
      cta: "Get Started"
    },
    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "Most popular - ideal for growing local businesses",
      popular: true,
      features: [
        "Everything in Starter",
        "Complete GMB optimization",
        "25+ local citations",
        "Keyword research & targeting",
        "On-page SEO optimization",
        "Review generation strategy",
        "Weekly ranking updates",
        "Phone support",
        "Up to 3 locations"
      ],
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      price: "$299",
      period: "/month",
      description: "For serious businesses wanting to dominate their market",
      popular: false,
      features: [
        "Everything in Professional",
        "Aggressive local link building",
        "Reputation management",
        "Citation cleanup & management",
        "Content creation (4 posts/month)",
        "Competitor analysis",
        "Custom strategy sessions",
        "Dedicated account manager",
        "Unlimited locations"
      ],
      cta: "Schedule Consultation"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">📍</span>
            </div>
            <span className="font-bold text-lg text-foreground">LocalSEO Pro</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link href="/services" className="text-foreground hover:text-accent transition-colors">Services</Link>
            <Link href="/case-studies" className="text-foreground hover:text-accent transition-colors">Case Studies</Link>
            <Link href="/pricing" className="text-foreground hover:text-accent transition-colors font-semibold">Pricing</Link>
            <Link href="/contact">
              <Button className="bg-accent hover:bg-orange-600 text-white">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white to-gray-50">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Choose the plan that fits your business. All plans include our core services with no hidden fees.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border-2 transition-all ${
                  plan.popular
                    ? 'border-accent bg-gradient-to-br from-orange-50 to-white shadow-2xl scale-105'
                    : 'border-gray-200 bg-white hover:border-accent hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="bg-accent text-white text-center py-2 font-semibold rounded-t-xl">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

                  <div className="mb-8">
                    <span className="text-5xl font-bold text-accent">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>

                  <Link href="/contact">
                    <Button
                      className={`w-full py-6 text-lg font-semibold mb-8 ${
                        plan.popular
                          ? 'bg-accent hover:bg-orange-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-foreground'
                      }`}
                    >
                      {plan.cta} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>

                  <div className="space-y-4">
                    {plan.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "Can I cancel anytime?",
                a: "Yes! There are no long-term contracts. You can cancel anytime with 30 days notice."
              },
              {
                q: "What if I don't see results?",
                a: "We're confident in our results. If you don't see improvements in 90 days, we'll work with you to adjust the strategy at no additional cost."
              },
              {
                q: "Do you offer a free trial?",
                a: "Yes! We offer a 14-day free trial on the Professional plan. No credit card required."
              },
              {
                q: "Can I upgrade or downgrade my plan?",
                a: "Absolutely! You can change your plan anytime. We'll prorate any charges or credits."
              },
              {
                q: "What if I have multiple locations?",
                a: "Great question! The Starter plan covers 1 location, Professional covers up to 3, and Enterprise covers unlimited locations."
              },
              {
                q: "Do you provide monthly reports?",
                a: "Yes! All plans include detailed monthly reports showing rankings, traffic, and ROI. Professional and Enterprise get more frequent updates."
              },
              {
                q: "How long until I see results?",
                a: "Most clients see improvements in 30-60 days, with significant results typically appearing within 3-6 months."
              },
              {
                q: "What's included in the free audit?",
                a: "Our free audit includes a GMB profile analysis, competitor comparison, keyword opportunities, and a personalized action plan."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-gray-200 hover:border-accent transition-colors">
                <h3 className="font-bold text-lg text-foreground mb-3">{item.q}</h3>
                <p className="text-gray-700">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">Detailed Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-bold text-foreground">Feature</th>
                  <th className="text-center py-4 px-4 font-bold text-foreground">Starter</th>
                  <th className="text-center py-4 px-4 font-bold text-foreground">Professional</th>
                  <th className="text-center py-4 px-4 font-bold text-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["GMB Optimization", "✓", "✓", "✓"],
                  ["Local Citations", "5", "25+", "50+"],
                  ["Keyword Research", "Basic", "Advanced", "Advanced"],
                  ["On-Page SEO", "✓", "✓", "✓"],
                  ["Review Management", "✓", "✓", "✓"],
                  ["Link Building", "✓", "✓", "✓✓"],
                  ["Content Creation", "-", "-", "4/month"],
                  ["Competitor Analysis", "-", "✓", "✓"],
                  ["Dedicated Manager", "-", "-", "✓"],
                  ["Locations Supported", "1", "3", "Unlimited"],
                  ["Reporting Frequency", "Monthly", "Weekly", "Daily"],
                  ["Support Level", "Email", "Phone", "Priority"]
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-4 font-semibold text-foreground">{row[0]}</td>
                    <td className="text-center py-4 px-4 text-gray-700">{row[1]}</td>
                    <td className="text-center py-4 px-4 text-gray-700">{row[2]}</td>
                    <td className="text-center py-4 px-4 text-gray-700">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent to-orange-600">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Start with a free audit and see exactly how much revenue you're leaving on the table.
          </p>
          <Link href="/contact">
            <Button className="bg-white text-accent hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              Get Your Free Audit <ArrowRight className="ml-2 w-5 h-5" />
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
