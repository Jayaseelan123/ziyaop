import { Button } from "@/components/ui/button";
import { ArrowRight, LogIn } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Calendar as DayPicker } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const Hero = () => {
  const { toast } = useToast();
  const [trialOpen, setTrialOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"choice" | "login" | "register">("choice");

  function handleTrialSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedDate) {
      toast({ title: "Please select a date", description: "Choose a date from the calendar." });
      return;
    }
    toast({ title: "Trial booked", description: "We'll reach out with next steps." });
    setTrialOpen(false);
  }

  function handleDemoSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Demo scheduled", description: "We've sent a confirmation to your email." });
    setDemoOpen(false);
  }

  function onRegister(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Account created", description: "Welcome to ZiyaSuite!" });
    setAuthOpen(false);
    setAuthMode("choice");
  }

  function onLogin(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Welcome back", description: "You are now signed in." });
    setAuthOpen(false);
    setAuthMode("choice");
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="AI background" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 light-gradient opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse" />
                Introducing ZiyaSuite
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              The blue-green powered SaaS suite for modern teams
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              ZiyaSuite unifies Ziya Chat, Ziya Flow, and Ziya Voice into one platform to automate engagement, workflows, and
              conversations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="hero" size="xl" className="group" onClick={() => setTrialOpen(true)}>
                Book a Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button variant="outline" size="xl" className="group" onClick={() => setDemoOpen(true)}>
                Start Free Trial
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">50,000+</div>
                <div className="text-sm text-muted-foreground">Businesses Trust Us</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">2M+</div>
                <div className="text-sm text-muted-foreground">Messages Automated</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-lg">
              <div className="bg-white rounded-2xl shadow-elegant p-6 animate-float">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">ZiyaSuite Dashboard</h3>
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <div className="text-2xl font-bold text-primary">24+</div>
                    <div className="text-sm text-muted-foreground">Demos booked</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-600">1M+</div>
                    <div className="text-sm text-muted-foreground">Organic clicks</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-accent/50 rounded-lg">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">ZC</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">1,500+ Leads collected</div>
                      <div className="text-xs text-muted-foreground">Ziya Chat • WhatsApp</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-lg shadow-lg p-3 animate-pulse-glow flex items-center gap-2">
                <img src="/src/assets/aspiren-logo.png" alt="Growth Icon" className="w-8 h-8 object-contain" />
                <div>
                  <div className="text-xs text-muted-foreground">62% revenue growth</div>
                  <div className="text-sm font-semibold text-primary">in 180 days</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      <Dialog open={trialOpen} onOpenChange={setTrialOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book a Demo</DialogTitle>
            <DialogDescription>Select a date and share your details.</DialogDescription>
          </DialogHeader>

          <form className="grid gap-3" onSubmit={handleTrialSubmit}>
            <Input placeholder="Full name" required />
            <Input type="email" placeholder="Work" required pattern="^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$" />
            <DayPicker mode="single" selected={selectedDate} onSelect={(d) => setSelectedDate(d as Date | undefined)} />
            <Button type="submit" variant="hero" disabled={!selectedDate}>Confirm booking</Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Start free trial</DialogTitle>
            <DialogDescription>We will tailor the demo to your use case.</DialogDescription>
          </DialogHeader>

          <form className="grid gap-3" onSubmit={handleDemoSubmit}>
            <Input placeholder="Full name" required />
            <Input type="email" placeholder="Work email" required pattern="^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$" />
            <Input placeholder="Company" required />
            <Button type="submit" variant="hero">Request demo</Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={authOpen} onOpenChange={(o) => { setAuthOpen(o); if (!o) setAuthMode("choice"); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{authMode === "choice" ? "Sign In" : authMode === "login" ? "Login to ZiyaSuite" : "Create your ZiyaSuite account"}</DialogTitle>
            <DialogDescription>
              {authMode === "choice"
                ? "Choose an option to continue."
                : authMode === "login"
                ? "Enter your credentials to access your account."
                : "Register to start your free trial."}
            </DialogDescription>
          </DialogHeader>

          {authMode === "choice" && (
            <div className="grid gap-3">
              <Button variant="hero" onClick={() => setAuthMode("register")}>Register</Button>
              <Button variant="outline" onClick={() => setAuthMode("login")}>Already Registered</Button>
            </div>
          )}

          {authMode === "register" && (
            <form className="grid gap-3" onSubmit={onRegister}>
              <Input placeholder="Full name" required />
              <Input type="email" placeholder="Email" required />
              <Input type="password" placeholder="Password" required />
              <Button type="submit" variant="hero">Create account</Button>
              <Button type="button" variant="ghost" onClick={() => setAuthMode("login")}>Already Registered? Login</Button>
            </form>
          )}

          {authMode === "login" && (
            <form className="grid gap-3" onSubmit={onLogin}>
              <Input type="email" placeholder="Email" required />
              <Input type="password" placeholder="Password" required />
              <Button type="submit" variant="hero">Sign In</Button>
              <Button type="button" variant="ghost" onClick={() => setAuthMode("register")}>New here? Register</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;