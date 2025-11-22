import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Check, Users, DollarSign, Headphones, TrendingUp, Award, Handshake } from "lucide-react";

const PartnerWithUs = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "30% Lifetime Commission",
      description: "Earn recurring commission on every sale with our industry-leading affiliate program"
    },
    {
      icon: Headphones,
      title: "Dedicated Support Team",
      description: "Get dedicated sales and support team assistance for your clients and partnership needs"
    },
    {
      icon: Handshake,
      title: "Warm Lead Sharing",
      description: "Access to qualified leads and co-selling opportunities to grow your business"
    },
    {
      icon: TrendingUp,
      title: "Marketing Resources",
      description: "Complete marketing toolkit including assets, training materials, and campaign templates"
    },
    {
      icon: Award,
      title: "Partner Recognition",
      description: "Exclusive partner badges, certifications, and recognition in our partner directory"
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Join our exclusive partner community for networking, training, and collaboration"
    }
  ];

  const stats = [
    { value: "50,000+", label: "Businesses Trust Us" },
    { value: "1,135+", label: "5-Star Reviews" },
    { value: "30%", label: "Commission Rate" },
    { value: "24/7", label: "Partner Support" }
  ];

  const partnerTypes = [
    {
      title: "Reseller Partners",
      description: "Sell Ziya products directly to your clients",
      features: [
        "Discounted pricing tiers",
        "White-label options available",
        "Dedicated account manager",
        "Custom billing and invoicing"
      ]
    },
    {
      title: "Affiliate Partners",
      description: "Promote Ziya and earn commissions",
      features: [
        "30% lifetime recurring commission",
        "Real-time tracking dashboard",
        "Marketing materials provided",
        "Monthly payouts"
      ]
    },
    {
      title: "Technology Partners",
      description: "Integrate with Ziya's platform",
      features: [
        "API access and documentation",
        "Technical support",
        "Co-marketing opportunities",
        "Joint solution development"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Earn{" "}
                  <span className="inline-block px-4 py-2 primary-gradient text-white rounded-lg transform -rotate-2 shadow-glow">
                    30%
                  </span>{" "}
                  lifetime recurring commission per sale
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8">
                  Join our partner program and grow your business with Ziya's AI-powered suite. 
                  Get access to dedicated support, marketing resources, and exclusive benefits.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button variant="hero" size="xl">
                    Join Now
                  </Button>
                  <Button variant="outline" size="xl">
                    Get Partner Assets
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6">
                  {stats.slice(0, 2).map((stat, index) => (
                    <div key={index} className="text-center lg:text-left">
                      <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Video Placeholder */}
              <div className="relative">
                <div className="bg-primary/10 rounded-2xl p-8 text-center">
                  <div className="w-full h-64 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Watch Partner Success Stories
                  </h3>
                  <p className="text-muted-foreground">
                    See how our partners are growing their businesses with Ziya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                What agencies can expect from Ziya in this partnership
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-2xl p-6 hover:bg-white/20 transition-colors">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-white/80">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Types */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Choose Your Partnership Model
              </h2>
              <p className="text-xl text-muted-foreground">
                We offer flexible partnership options to match your business goals
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {partnerTypes.map((type, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-elegant border border-border/50">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{type.title}</h3>
                  <p className="text-muted-foreground mb-6">{type.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {type.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant={index === 1 ? "hero" : "outline"} className="w-full">
                    Learn More
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 bg-accent/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Partner Success Stories
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-elegant">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">TechFlow Agency</h3>
                    <p className="text-muted-foreground">Digital Marketing Agency</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  "Partnering with Ziya has been a game-changer. We've generated over $500K in additional revenue 
                  and our clients love the AI automation solutions."
                </p>
                <div className="text-2xl font-bold text-primary">$500K+ Revenue Generated</div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-elegant">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">GrowthPartners Inc</h3>
                    <p className="text-muted-foreground">Business Consultancy</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  "The 30% recurring commission and dedicated support team have helped us scale our 
                  consulting business beyond our expectations."
                </p>
                <div className="text-2xl font-bold text-primary">300% Partner Growth</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Partner with Ziya?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of successful partners who are growing their businesses with our AI-powered suite
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl">
                Apply Now - It's Free
              </Button>
              <Button variant="outline" size="xl">
                Schedule a Partner Call
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PartnerWithUs;