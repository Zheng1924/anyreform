"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Scheduler } from "@/components/scheduler";
import { ScrollReveal } from "@/components/scroll-animations";
import { GlowingEffect } from "@/components/glowing-effect";
import { ClickParticles, useClickParticles } from "@/components/click-particles";
import { ArrowDown, Mail, Phone, MapPin, Instagram, Sparkles } from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const { particleState, triggerParticles, resetParticles } = useClickParticles();

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      triggerParticles(e as unknown as React.MouseEvent);
      setTimeout(() => {
        resetParticles();
        setEmailSubmitted(true);
      }, 400);
    }
  };

  const scrollToScheduler = () => {
    document.getElementById("scheduler")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      <ClickParticles 
        trigger={particleState.trigger} 
        x={particleState.x} 
        y={particleState.y}
        onComplete={resetParticles}
      />

      {/* Sticky Promo Banner */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground py-2 px-4 text-center text-sm font-medium"
        initial={{ y: -40 }}
        animate={{ y: 0 }}
        transition={{ delay: 1 }}
      >
        🎉 15% OFF Your First 5 Sessions — Book Now!
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/Pilates.png"
        >
          <source src="/hero-video.mov" type="video/quicktime" />
          <source src="/hero-video.mov" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-white/20 text-white border-0 backdrop-blur-sm px-4 py-1">
              <Sparkles className="w-3 h-3 mr-1" /> South Florida's Premier Studio
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Transform Your Body at{" "}
              <span className="text-primary">ANYREFORM</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
              Premium Pilates classes designed to sculpt, strengthen, and transform. 
              Join the most sought-after studio in Miami.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GlowingEffect glowColor="#14b8a6">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
                  onClick={(e) => {
                    triggerParticles(e);
                    setTimeout(() => {
                      resetParticles();
                      scrollToScheduler();
                    }, 300);
                  }}
                >
                  Book Your First Class
                </Button>
              </GlowingEffect>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 border-white text-white hover:bg-white/10"
                onClick={() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Studio
              </Button>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex flex-col items-center text-white/70 cursor-pointer"
              onClick={() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span className="text-sm mb-2">Scroll to explore</span>
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Studio Vibe Section */}
      <section id="studio" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">The Experience</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                A Space Designed for Transformation
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Step into our light-filled studio, equipped with state-of-the-art 
                reformers and designed for your best workout yet.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: "/Pilates.png", title: "Premium Equipment" },
              { img: "/Pilates 2.png", title: "Light-Filled Studio" },
              { img: "/Pilates 3.png", title: "Intimate Classes" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <motion.div 
                  className="relative aspect-[4/5] rounded-2xl overflow-hidden group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-semibold">{item.title}</h3>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Expert Team</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Learn from the Best
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our certified instructors bring years of experience and passion 
                to every class.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Chen", role: "Master Instructor", img: "/pilates 1.jpg" },
              { name: "Maya Johnson", role: "Reformer Specialist", img: "/Pilates 4.png" },
              { name: "Emma Davis", role: "Beginner Expert", img: "/Pilates 5.png" },
            ].map((instructor, i) => (
              <ScrollReveal key={instructor.name} delay={i * 0.15}>
                <div className="text-center">
                  <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                    <img 
                      src={instructor.img} 
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold">{instructor.name}</h3>
                  <p className="text-muted-foreground">{instructor.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture Section */}
      <section className="py-20 px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-primary/10 border border-primary/20 rounded-3xl p-10">
              <Badge className="mb-4 bg-primary text-primary-foreground">
                Limited Time Offer
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Get 10% Off Your First Class
              </h2>
              <p className="text-muted-foreground mb-6">
                Subscribe to our newsletter and receive exclusive offers, 
                class updates, and wellness tips.
              </p>

              {!emailSubmitted ? (
                <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input 
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1"
                    required
                  />
                  <GlowingEffect>
                    <Button type="submit" className="bg-primary">
                      Get Offer
                    </Button>
                  </GlowingEffect>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-primary font-semibold"
                >
                  🎉 Check your inbox for your exclusive offer!
                </motion.div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Scheduler Section */}
      <section id="scheduler" className="py-24 px-4 bg-muted/30">
        <Scheduler />
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <a href="tel:+13051234567" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                <span>(305) 123-4567</span>
              </a>
              
              <a href="mailto:hello@anyreform.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                <span>hello@anyreform.com</span>
              </a>
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Miami, FL</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">ANYREFORM</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © 2026 ANYREFORM. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
