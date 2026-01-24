"use client";

import React from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Compass, 
  Target, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  Briefcase,
  BookOpen,
  BarChart3,
  Building,
  MessageSquare
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent mx-auto mb-6">
            <Compass className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Your Compass to
            <span className="text-accent block">Career Success</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Get personalized guidance for interview preparation, job hunting, and career growth. 
            Navigate your professional journey with confidence using our AI-powered career intelligence platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/jobs">
                Browse Jobs
                <Briefcase className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Explore Our Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover tailored solutions to accelerate your career journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-[#0E3B2F]" />
                </div>
                <CardTitle className="text-xl">Preparation Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Comprehensive guides to help you prepare for your career advancement.
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/guide">
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-[#0E3B2F]" />
                </div>
                <CardTitle className="text-xl">Personalised Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Practice with AI-powered mock interviews and get personalized feedback.
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/interview-prep">
                    Start Practicing
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Building className="w-6 h-6 text-[#0E3B2F]" />
                </div>
                <CardTitle className="text-xl">AI-powered mock interviews</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Specialized preparation for interviews at top companies.
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/company-interviews">
                    Explore Companies
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6 text-[#0E3B2F]" />
                </div>
                <CardTitle className="text-xl">Live Job Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Browse the latest job opportunities and apply directly.
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/jobs">
                    View Jobs
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Why Choose SkillGPS?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">AI-Powered Insights</h3>
                    <p className="text-muted-foreground">Get personalized recommendations based on your unique profile and career goals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Real-Time Job Market Data</h3>
                    <p className="text-muted-foreground">Access the latest job opportunities and market trends to stay ahead of the competition.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Comprehensive Career Support</h3>
                    <p className="text-muted-foreground">From interview prep to skill development, we support every aspect of your career journey.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Easy to Use</h3>
                    <p className="text-muted-foreground">Intuitive interface designed to help you focus on what matters most - your career growth.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-accent mx-auto mb-6 flex items-center justify-center">
                <Compass className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Navigate Your Career?</h3>
              <p className="text-muted-foreground mb-6">
                Join thousands of professionals who have accelerated their careers with SkillGPS.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Take Control of Your Career Today
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Don't leave your career to chance. Get the guidance and tools you need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Started Free
            </Button>
            <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary-foreground/70 text-sm">
            © 2026 SkillGPS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}