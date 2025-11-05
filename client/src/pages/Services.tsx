import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Services() {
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
            <Link href="/services" className="text-foreground hover:text-accent transition-colors font-semibold">Services</Link>
            <Link href="/case-studies" className="text-foreground hover:text-accent transition-colors">Case Studies</Link>
            <Link href="/pricing" className="text-foreground hover:text-accent transition-colors">Pricing</Link>
            <Link href="/contact">
              <Button className="bg-accent hover:bg-orange-600 text-white">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-white to-gray-50">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Comprehensive local SEO solutions to help your business rank higher and attract more customers from Google.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="space-y-16">
            {[
              {
                title: "Google My Business Optimization",
                icon: "🗺️",
                description: "Your Google My Business profile is often the first thing customers see. We optimize every element to maximize visibility and conversions.",
                features: [
                  "Complete profile optimization",
                  "High-quality photo management",
                  "Service area optimization",
                  "Attribute optimization",
                  "Post scheduling and management",
                  "Q&A management"
                ]
              },
              {
                title: "Local Keyword Research & Optimization",
                icon: "🔍",
                description: "We identify the exact keywords your customers are searching for and optimize your website to rank for them.",
                features: [
                  "Comprehensive keyword research",
                  "Local intent analysis",
                  "On-page SEO optimization",
                  "Meta tag optimization",
                  "Schema markup implementation",
                  "Content optimization"
                ]
              },
              {
                title: "Citation Building & Management",
                icon: "📋",
                description: "Consistent business information across the web signals trust to Google. We build and manage citations on top directories.",
                features: [
                  "NAP consistency audit",
                  "Citation building on top 50+ directories",
                  "Citation cleanup and correction",
                  "Local directory submissions",
                  "Industry-specific citations",
                  "Ongoing monitoring"
                ]
              },
              {
                title: "Review Management & Reputation",
                icon: "⭐",
                description: "Reviews are crucial for local rankings and customer trust. We help you get more positive reviews and manage your reputation.",
                features: [
                  "Review generation strategy",
                  "Review monitoring across platforms",
                  "Response templates and management",
                  "Reputation analysis",
                  "Negative review mitigation",
                  "Monthly reputation reports"
                ]
              },
              {
                title: "Local Link Building",
                icon: "🔗",
                description: "Quality local links boost your authority and rankings. We build relevant, high-quality links from local sources.",
                features: [
                  "Local business directory links",
                  "Community organization links",
                  "Local sponsorship links",
                  "Industry-specific links",
                  "Local press release distribution",
                  "Link quality monitoring"
                ]
              },
              {
                title: "Website Optimization for Local SEO",
                icon: "💻",
                description: "Your website is the hub of your local SEO efforts. We optimize it for both search engines and conversions.",
                features: [
                  "Mobile optimization",
                  "Site speed optimization",
                  "Local schema markup",
                  "Location pages creation",
                  "Internal linking optimization",
                  "Conversion rate optimization"
                ]
              }
            ].map((service, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center pb-16 border-b border-gray-200 last:border-b-0">
                <div>
                  <div className="text-6xl mb-6">{service.icon}</div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-8">{service.description}</p>
                  <Link href="/contact">
                    <Button className="bg-accent hover:bg-orange-600 text-white">
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {service.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">Why Choose LocalSEO Pro?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Proven Results",
                description: "Our clients see an average of 3x traffic increase within 6 months. We focus on measurable results, not vanity metrics."
              },
              {
                title: "Local Expertise",
                description: "We specialize exclusively in local SEO. We understand the nuances of local search and what it takes to dominate your market."
              },
              {
                title: "Transparent Reporting",
                description: "You'll get monthly reports showing exactly what we did, the results achieved, and the ROI of your investment."
              },
              {
                title: "Personalized Strategy",
                description: "Every business is unique. We create custom strategies tailored to your industry, competition, and goals."
              },
              {
                title: "Ongoing Support",
                description: "Local SEO is not a one-time project. We provide ongoing optimization and support to keep you ahead of competitors."
              },
              {
                title: "Affordable Pricing",
                description: "We offer flexible packages starting at just $25/month for startups, with options for every budget."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-gray-200 hover:border-accent hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent to-orange-600">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Schedule a free consultation to discuss your local SEO needs and see how we can help your business grow.
          </p>
          <Link href="/contact">
            <Button className="bg-white text-accent hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              Schedule Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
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
