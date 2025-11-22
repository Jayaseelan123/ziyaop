import Navigation from "@/components/Navigation";
import ProductHero from "@/components/ProductHero";
import FeatureSection from "@/components/FeatureSection";
import PricingCard from "@/components/PricingCard";

import { 
  Mic, 
  Zap, 
  Users, 
  Shield, 
  Brain, 
  Phone, 
  Globe, 
  Headphones,
  Cpu,
  Languages
} from "lucide-react";

const ZiyaVoice = () => {
  const heroFeatures = [
    "Natural Voice AI Conversations",
    "Real-time Speech Processing",
    "Multi-language Voice Support",
    "Telephony System Integration"
  ];

  const heroStats = [
    { value: "1M+", label: "Calls Handled" },
    { value: "95%", label: "Satisfaction Rate" },
    { value: "<200ms", label: "Response Time" }
  ];

  // ✅ UPDATED detailedFeatures (the one you requested)
  const detailedFeatures = [
    {
      title: "Natural Voice AI Conversations",
      description:
        "Engage users with human-like AI voice interactions for support, sales, and automated workflows.",
      icon: <Mic className="h-8 w-8 text-white" />,
      benefits: [
        "Human-like natural speech responses",
        "Understands accents & speaking variations",
        "Dynamic real-time conversation flow",
        "Ideal for customer support & sales bots",
        "Emotion-aware responses",
        "Reduces manual call handling workload"
      ]
    },
    {
      title: "Real-time Speech Processing",
      description:
        "Process, analyze, and transcribe speech instantly with low-latency voice recognition.",
      icon: <Cpu className="h-8 w-8 text-white" />,
      benefits: [
        "Real-time speech-to-text conversion",
        "Low-latency streaming processing",
        "Noise cancellation & clarity optimization",
        "Instant response generation",
        "Perfect for live agent assistance",
        "Highly optimized for fast workflows"
      ]
    },
    {
      title: "Multi-language Voice Support",
      description:
        "Speak and understand 50+ languages with advanced multilingual voice AI capabilities.",
      icon: <Languages className="h-8 w-8 text-white" />,
      benefits: [
        "Supports 50+ global languages",
        "Real-time language detection",
        "Localized pronunciation accuracy",
        "Accent adaptation engine",
        "Perfect for global businesses",
        "Consistent voice quality across languages"
      ]
    },
    {
      title: "Telephony System Integration",
      description:
        "Integrate AI-powered voice automation with telephony platforms for inbound and outbound calling.",
      icon: <Phone className="h-8 w-8 text-white" />,
      benefits: [
        "Connect with SIP & VoIP systems",
        "Automate inbound customer calls",
        "AI-driven outbound calling flows",
        "Smart IVR with voice routing",
        "Call recording & analytics",
        "Scales to thousands of calls/day"
      ]
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹999",
      period: "/month",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to 500 minutes/month",
        "Basic voice AI features",
        "5 concurrent calls",
        "Email support",
        "Standard voice models",
        "Basic analytics"
      ],
      notIncluded: [
        "Custom voice cloning",
        "Advanced integrations",
        "Priority support"
      ],
      ctaText: "Start Free Trial",
      ctaVariant: "outline"
    },
    {
      name: "Professional",
      price: "₹1499",
      period: "/month",
      description: "Advanced features for growing call centers",
      features: [
        "Up to 5,000 minutes/month",
        "Advanced voice AI with emotions",
        "25 concurrent calls",
        "Custom voice cloning",
        "All integrations",
        "Priority support",
        "Advanced analytics",
        "Call recording & transcription"
      ],
      isPopular: true,
      ctaText: "Start Free Trial",
      ctaVariant: "hero"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Tailored solution for large organizations",
      features: [
        "Unlimited minutes",
        "Unlimited concurrent calls",
        "Custom AI model training",
        "Dedicated account manager",
        "On-premise deployment",
        "SLA guarantees",
        "Advanced security",
        "White-label options"
      ],
      ctaText: "Contact Sales",
      ctaVariant: "outline"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <ProductHero
        title="Transform Voice Interactions with AI Intelligence"
        subtitle="Ziya Voice"
        description="Cutting-edge voice AI platform that creates natural conversational experiences with advanced speech recognition, synthesis, and real-time processing for superior customer engagement."
        features={heroFeatures}
        gradient="bg-gradient-to-br from-purple-500 to-pink-600"
        icon={<Mic className="h-5 w-5 text-white" />}
        stats={heroStats}
      />

      <FeatureSection
        title="The future of voice AI is here"
        subtitle="Revolutionary voice technology that delivers human-like conversations, emotional intelligence, and seamless integration capabilities."
        features={detailedFeatures}
      />

      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why leading companies trust Ziya Voice
            </h2>
            <p className="text-xl text-muted-foreground">
              Industry-leading voice AI technology with proven results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <Zap className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Ultra-Low Latency</h3>
              <p className="text-muted-foreground">Sub-200ms response times</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Enterprise Security</h3>
              <p className="text-muted-foreground">End-to-end encryption & compliance</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Scalable Infrastructure</h3>
              <p className="text-muted-foreground">Handle thousands of concurrent calls</p>
            </div>
            <div className="text-center">
              <Headphones className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">24/7 Expert Support</h3>
              <p className="text-muted-foreground">Dedicated voice AI specialists</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 text-center shadow-elegant">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to revolutionize your voice interactions?
            </h3>
            <p className="text-muted-foreground mb-8">
              Join companies achieving 95% customer satisfaction with Ziya Voice AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center h-14 px-10 text-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg shadow-glow hover:shadow-elegant hover:scale-105 transition-all duration-300">
                Start Free 14-Day Trial
              </button>
              <button className="inline-flex items-center justify-center h-14 px-10 text-lg font-medium text-purple-600 bg-white border-2 border-purple-600 rounded-lg hover:bg-purple-50 transition-all duration-300">
                Hear Voice Demo
              </button>
            </div>
          </div>

        </div>
      </section>

      <PricingCard
        title="Voice AI plans for every scale"
        subtitle="From startups to enterprise call centers, choose the plan that fits your voice interaction needs and volume requirements."
        plans={pricingPlans}
      />
    </div>
  );
};

export default ZiyaVoice;
