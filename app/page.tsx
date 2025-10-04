"use client"

import { Satellite, Droplets, Sprout, TrendingUp, CheckCircle, Users, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Reveal } from "@/components/ui/reveal"
import { SmoothScroll } from "@/components/ui/smooth-scroll"
import { Drawer, DrawerTrigger, DrawerContent, DrawerClose } from "@/components/ui/drawer"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
// translations removed — using English strings directly

export default function LandingPage() {
  // translations via <T k="..." /> to avoid hook usage in server render
  return (
    <div className="min-h-screen bg-background">
      <SmoothScroll />
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Satellite className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">AgroSphere</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Home
              </Link>
              <Link
                href="#pricing"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
            </div>
            {/* Mobile hamburger */}
            <div className="md:hidden">
              <Drawer>
                <DrawerTrigger asChild>
                  <button aria-label="Open menu" className="p-2 rounded-md hover:bg-muted/50">
                    <Menu className="h-6 w-6" />
                  </button>
                </DrawerTrigger>

                <DrawerContent>
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-2">
                      <Satellite className="h-6 w-6 text-primary" />
                      <span className="text-lg font-bold">AgroSphere</span>
                    </div>
                    <DrawerClose asChild>
                      <button aria-label="Close menu" className="p-2 rounded-md hover:bg-muted/50">
                        <X className="h-6 w-6" />
                      </button>
                    </DrawerClose>
                  </div>

                  <nav className="flex flex-col gap-4 px-4 py-2">
                    <Link href="#" className="text-lg font-medium hover:text-foreground">
                      Home
                    </Link>
                    <Link href="#pricing" className="text-lg font-medium hover:text-foreground">
                      Pricing
                    </Link>
                    <Link href="#features" className="text-lg font-medium hover:text-foreground">
                      Features
                    </Link>
                    <Link href="#about" className="text-lg font-medium hover:text-foreground">
                      About
                    </Link>

                    <div className="pt-4 border-t border-border mt-2">
                      <Link href="/login">
                        <Button variant="ghost" className="w-full text-left">
                          Log In
                        </Button>
                      </Link>
                      <Link href="/register">
                        <Button className="w-full mt-2">Start Free Trial</Button>
                      </Link>
                    </div>
                  </nav>
                </DrawerContent>
              </Drawer>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/login">
                  <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                  <Button size="sm" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Powered by Satellite Technology
              </div>

              <Reveal className="delay-0">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                  Smart Farming from Space
                </h1>
              </Reveal>

              <Reveal className="delay-100">
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  Reduce crop losses, save water, and boost yields with real-time satellite monitoring.
                </p>
              </Reveal>

              <div className="flex flex-col sm:flex-row gap-4">
                <Reveal className="delay-200">
                  <Link href="/dashboard">
                    <Button size="lg" className="w-full sm:w-auto gap-2 text-base">
                      Try Free for 14 Days
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </Reveal>
                <Reveal className="delay-300">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-base bg-transparent">
                    Watch Demo
                  </Button>
                </Reveal>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-2xl">
                <Image
                  src="/satellite-view-of-agricultural-farmland-with-green.jpg"
                  alt="Satellite view of agricultural farmland"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-3">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">+32%</div>
                    <div className="text-sm text-muted-foreground">Yield Increase</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible plans to match your farm's needs — pay per feddan, scale as you grow.
            </p>
          </div>

          {/* Plans Card (copied from Settings - price cards) */}
          {(() => {
            const subscriptionPlans = [
              {
                name: "Basic",
                price: "$15",
                unit: "per feddan",
                features: ["Basic monitoring", "Weekly reports", "Email alerts"],
              },
              {
                name: "Standard",
                price: "$20",
                unit: "per feddan",
                features: ["Real-time monitoring", "Daily reports", "SMS + Email alerts", "Pest detection"],
                current: true,
              },
              {
                name: "Pro",
                price: "$40",
                unit: "per feddan",
                features: ["Advanced AI insights", "Hourly updates", "Priority support", "Custom recommendations"],
              },
            ]

            return (
              <div className="mx-auto max-w-4xl">
                <Card className="border-border/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">Plans</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 md:grid-cols-3">
                      {subscriptionPlans.map((plan, i) => (
                        <Reveal
                          key={plan.name}
                          className={i === 0 ? "delay-100" : i === 1 ? "delay-200" : "delay-300"}
                        >
                          <div
                            data-slot="card"
                            className={
                              "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border shadow-sm border-border/50 transform transition-transform duration-300 hover:scale-105 focus-within:scale-105 p-0 min-h-[18rem]"
                            }
                          >
                            <div className="px-6 py-6 flex items-start justify-between">
                              <div>
                                <p className="text-base font-semibold text-foreground">{plan.name}</p>
                                <p className="text-xs text-muted-foreground">{plan.unit}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-foreground">{plan.price}</p>
                                {plan.current && plan.price !== "$20" && (
                                  <span className="inline-block rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                                    Current
                                  </span>
                                )}
                              </div>
                            </div>

                            <ul className="px-6 space-y-2 text-sm text-muted-foreground flex-1">
                              {plan.features.map((f, idx) => (
                                <li key={idx}>• {f}</li>
                              ))}
                            </ul>

                            <div className="px-6 pb-6">
                              <Link href="/login">
                                <Button variant={plan.current ? "secondary" : "outline"} className="w-full">
                                  Upgrade
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })()}
        </div>
      </section>

      {/* Stats Section */}
  <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">10,000+</div>
              <div className="mt-2 text-sm text-muted-foreground">Active Farmers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50M+</div>
              <div className="mt-2 text-sm text-muted-foreground">Hectares Monitored</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">40%</div>
              <div className="mt-2 text-sm text-muted-foreground">Water Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="mt-2 text-sm text-muted-foreground">Crop Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Everything You Need to Optimize Your Farm
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Powerful satellite technology made simple and affordable for farmers worldwide
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Reveal className="delay-100">
              <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <Satellite className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Real-Time Satellite Imagery</h3>
              <p className="text-muted-foreground leading-relaxed">
                Access high-resolution satellite images updated every 48 hours to monitor crop health and field
                conditions
              </p>
              </Card>
            </Reveal>

            <Reveal className="delay-200">
              <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <Sprout className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Vegetation Indices</h3>
              <p className="text-muted-foreground leading-relaxed">
                Track NDVI, NDWI, and EVI to identify crop stress, water deficiency, and growth patterns early
              </p>
              </Card>
            </Reveal>

            <Reveal className="delay-300">
              <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <Droplets className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Smart Irrigation Alerts</h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive SMS and email alerts when your crops need water, reducing waste and improving yields
              </p>
              </Card>
            </Reveal>

            <Reveal className="delay-400">
              <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Actionable Recommendations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get specific advice on irrigation, fertilization, and pest control based on your field data
              </p>
              </Card>
            </Reveal>

            <Reveal className="delay-500">
              <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Multi-Field Management</h3>
              <p className="text-muted-foreground leading-relaxed">
                Monitor multiple fields from one dashboard with role-based access for your team
              </p>
              </Card>
            </Reveal>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Language Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                English language support. More languages can be added on request.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* NDVI Data Insights Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Reveal className="delay-100">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                NDVI Data Insights
              </h2>
            </Reveal>
            <Reveal className="delay-200">
              <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                AgroSphere uses advanced satellite NDVI analysis to monitor vegetation health and provide actionable insights for sustainable farming. 
                Our comprehensive reports help you understand crop performance, identify stress areas, and optimize your agricultural practices.
              </p>
            </Reveal>
            <Reveal className="delay-300">
              <div className="mt-8">
                <Link href="/AgroSphere_report.html">
                  <Button size="lg" className="gap-2 text-base">
                    View Full Report
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="about" className="bg-muted/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="delay-100">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To democratize agricultural intelligence by providing affordable, real-time, and practical insights that
                  help farmers reduce crop loss, increase yield, and secure sustainable food production.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  AgroSphere is a pioneering agritech initiative born in Egypt with a global vision: empowering farmers
                  through space technology. We design and deploy CubeSats equipped with multi-spectral sensors to monitor
                  crop health from space.
                </p>
              </div>
            </Reveal>

            <Reveal className="delay-200">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A world where every farmer—regardless of size or resources—has access to space-powered intelligence,
                  creating resilient agricultural systems and ensuring global food security.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">Affordable & Scalable</div>
                      <div className="text-sm text-muted-foreground">
                        Designed for medium farms with accessible pricing
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">Actionable Insights</div>
                      <div className="text-sm text-muted-foreground">
                        Not just data—practical recommendations you can use
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-foreground">Global Reach</div>
                      <div className="text-sm text-muted-foreground">Expanding to India, Africa, and the Middle East</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16 sm:py-24 text-center">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
                Ready to Transform Your Farm?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/90 text-pretty">
                Join thousands of farmers already using AgroSphere to optimize their yields and reduce losses
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 text-base">
                    Start Your Free Trial
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
                >
                  Contact Sales
                </Button>
              </div>
              <p className="mt-6 text-sm text-primary-foreground/80">
                14-day free trial • No credit card required • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Satellite className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">AgroSphere</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Smart farming from space. Empowering farmers with satellite intelligence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#about" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 AgroSphere. All rights reserved. Built with space technology for sustainable agriculture.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
