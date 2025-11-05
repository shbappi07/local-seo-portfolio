import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      business: "ABC Plumbing Services",
      industry: "Plumbing",
      location: "Austin, TX",
      challenge: "Ranked on page 3 for local plumbing keywords, getting only 5-10 calls per month",
      solution: "Complete GMB optimization, local keyword targeting, citation building, and review generation",
      results: {
        ranking: "Page 1 (Position 3-5)",
        traffic: "+320%",
        calls: "45-50/month",
        revenue: "+$15,000/month"
      },
      timeline: "6 months"
    },
    {
      id: 2,
      business: "Elite Dental Practice",
      industry: "Dentistry",
      location: "Denver, CO",
      challenge: "New practice with no online visibility, competing against established dental offices",
      solution: "Strategic local SEO from scratch, website optimization, local link building, review strategy",
      results: {
        ranking: "Page 1 (Position 1-2)",
        traffic: "+450%",
        appointments: "+35/month",
        revenue: "+$22,000/month"
      },
      timeline: "5 months"
    },
    {
      id: 3,
      business: "HomeClean Solutions",
      industry: "House Cleaning",
      location: "Miami, FL",
      challenge: "Inconsistent rankings, poor GMB profile, negative reviews affecting reputation",
      solution: "GMB audit and optimization, reputation management, citation cleanup, review response strategy",
      results: {
        ranking: "Page 1 (Position 2-4)",
        traffic: "+280%",
        bookings: "+60/month",
        revenue: "+$18,000/month"
      },
      timeline: "4 months"
    },
    {
      id: 4,
      business: "Local Auto Repair",
      industry: "Auto Repair",
      location: "Portland, OR",
      challenge: "Lost rankings after Google algorithm update, traffic dropped 50%",
      solution: "Complete SEO audit, technical fixes, content optimization, local link recovery",
      results: {
        ranking: "Page 1 (Position 4-6)",
        traffic: "+275%",
        customers: "+25/month",
        revenue: "+$12,000/month"
      },
      timeline: "3 months"
    },
    {
      id: 5,
      business: "Fitness First Gym",
      industry: "Fitness",
      location: "Seattle, WA",
      challenge: "Multiple locations, inconsistent information across web, poor local rankings",
      solution: "Multi-location SEO strategy, GMB optimization for all locations, local citations",
      results: {
        ranking: "Page 1 (All locations)",
        traffic: "+380%",
        memberships: "+120/month",
        revenue: "+$28,000/month"
      },
      timeline: "6 months"
    },
    {
      id: 6,
      business: "Premier Salon & Spa",
      industry: "Beauty",
      location: "Los Angeles, CA",
      challenge: "Competing in highly competitive market, low online visibility",
      solution: "Aggressive local SEO, service page optimization, review generation, local partnerships",
      results: {
        ranking: "Page 1 (Position 2-3)",
        traffic: "+410%",
        bookings: "+85/month",
        revenue: "+$20,000/month"
      },
      timeline: "5 months"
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
            <Link href="/case-studies" className="text-foreground hover:text-accent transition-colors font-semibold">Case Studies</Link>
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
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Case Studies</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Real results from real businesses. See how we've helped local companies dominate their markets and grow revenue.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-16 bg-white border-b border-gray-200">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <p className="text-gray-600">Businesses Helped</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">3x</div>
              <p className="text-gray-600">Average Traffic Increase</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">$2.5M+</div>
              <p className="text-gray-600">Revenue Generated</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <p className="text-gray-600">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="space-y-12">
            {caseStudies.map((study, idx) => (
              <div key={study.id} className={`grid md:grid-cols-2 gap-12 pb-12 border-b border-gray-200 last:border-b-0 ${idx % 2 === 1 ? 'md:grid-cols-2 md:direction-rtl' : ''}`}>
                <div className={`flex flex-col justify-center ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="inline-block bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold w-fit mb-4">
                    {study.industry}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{study.business}</h2>
                  <p className="text-gray-600 mb-6">{study.location}</p>

                  <div className="mb-8">
                    <h3 className="font-bold text-foreground mb-2">The Challenge</h3>
                    <p className="text-gray-700">{study.challenge}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="font-bold text-foreground mb-2">Our Solution</h3>
                    <p className="text-gray-700">{study.solution}</p>
                  </div>

                  <div className="text-sm text-gray-600">
                    <strong>Timeline:</strong> {study.timeline}
                  </div>
                </div>

                <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-accent to-orange-600 rounded-2xl p-8 text-white">
                    <h3 className="text-2xl font-bold mb-8">Results Achieved</h3>
                    <div className="space-y-6">
                      {Object.entries(study.results).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between pb-6 border-b border-orange-500 last:border-b-0">
                          <span className="text-orange-100 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5" />
                            <span className="text-2xl font-bold">{value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John Martinez",
                business: "ABC Plumbing",
                text: "We went from 5 calls a month to 50+. The ROI has been incredible. LocalSEO Pro really knows what they're doing.",
                rating: 5
              },
              {
                name: "Sarah Chen",
                business: "Elite Dental",
                text: "As a new practice, we were struggling to get patients. Within 6 months, we're fully booked. Highly recommend!",
                rating: 5
              },
              {
                name: "Mike Thompson",
                business: "HomeClean Solutions",
                text: "Professional, transparent, and results-driven. They fixed our GMB profile and our reputation. Best investment we've made.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-gray-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent to-orange-600">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business rank higher and grow revenue.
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
