import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", business: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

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
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Get Your Free Audit</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Let's discuss your local SEO needs and create a custom plan to help your business rank higher and get more customers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-8">Contact Information</h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                    <a href="mailto:hello@localseopro.com" className="text-gray-600 hover:text-accent transition-colors">
                      hello@localseopro.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Phone</h3>
                    <a href="tel:+15551234567" className="text-gray-600 hover:text-accent transition-colors">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Location</h3>
                    <p className="text-gray-600">
                      Available nationwide<br />
                      Remote consultations
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-gray-50 rounded-xl border border-gray-200">
                <h3 className="font-bold text-foreground mb-4">Response Time</h3>
                <p className="text-gray-700 text-sm">
                  We typically respond to inquiries within 2 hours during business hours (9am-6pm EST, Monday-Friday).
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-200">
                <h2 className="text-2xl font-bold text-foreground mb-8">Send us a Message</h2>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="text-4xl mb-4">✓</div>
                    <h3 className="font-bold text-green-900 mb-2">Thank You!</h3>
                    <p className="text-green-800">
                      We've received your inquiry and will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="business"
                        value={formData.business}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="Your Business Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Tell us about your needs *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                        placeholder="What are your main goals? What challenges are you facing with local SEO?"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-accent hover:bg-orange-600 text-white py-4 text-lg font-semibold"
                    >
                      Send Message <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>

                    <p className="text-xs text-gray-600 text-center">
                      We respect your privacy. Your information is secure and will only be used to contact you about your inquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            What Happens After You Contact Us?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Quick Response",
                description: "We'll reach out within 2 hours to discuss your needs and answer any questions."
              },
              {
                step: "2",
                title: "Free Audit",
                description: "We'll conduct a comprehensive local SEO audit of your business and competitors."
              },
              {
                step: "3",
                title: "Custom Plan",
                description: "We'll create a personalized strategy tailored to your goals and budget."
              },
              {
                step: "4",
                title: "Get Started",
                description: "If you're ready, we'll begin implementing the strategy and tracking results."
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

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">Common Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "Is the audit really free?",
                a: "Yes! Our free audit is completely free with no strings attached. We just want to show you what's possible for your business."
              },
              {
                q: "How long does the audit take?",
                a: "The initial consultation takes about 30 minutes. We'll follow up with a detailed written audit within 2-3 business days."
              },
              {
                q: "Do I have to hire you after the audit?",
                a: "Not at all! The audit is yours to keep. Many clients use it to understand their local SEO better, whether they work with us or not."
              },
              {
                q: "What's your availability?",
                a: "We work with businesses nationwide and offer flexible scheduling. We can typically accommodate your preferred time within 48 hours."
              },
              {
                q: "What if I'm not ready yet?",
                a: "That's fine! We're happy to answer questions and help you understand local SEO better. You can reach out anytime you're ready."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-accent transition-colors">
                <h3 className="font-bold text-lg text-foreground mb-3">{item.q}</h3>
                <p className="text-gray-700">{item.a}</p>
              </div>
            ))}
          </div>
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
