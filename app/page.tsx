import {
  Shield,
  AlertTriangle,
  Eye,
  BookOpen,
  Users,
  CheckCircle,
  TrendingUp,
  Building2,
  Mail,
  Phone,
  Globe,
  Target,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Bar, BarChart } from "recharts"
import Link from "next/link"

// Phishing attack data for 2020-2024
const phishingTrendsData = [
  { year: 2020, attacks: 241342, businessLosses: 350.4 }, // ₹350.4 billion
  { year: 2021, attacks: 323972, businessLosses: 575.1 }, // ₹575.1 billion
  { year: 2022, attacks: 422156, businessLosses: 858.5 }, // ₹858.5 billion
  { year: 2023, attacks: 554327, businessLosses: 1025.1 }, // ₹1,025.1 billion
  { year: 2024, attacks: 611891, businessLosses: 1259.3 }, // ₹1,259.3 billion
]

// Business sector attack data
const sectorData = [
  { sector: "Financial", attacks: 28, percentage: 28 },
  { sector: "Healthcare", attacks: 22, percentage: 22 },
  { sector: "Technology", attacks: 18, percentage: 18 },
  { sector: "Retail", attacks: 15, percentage: 15 },
  { sector: "Government", attacks: 12, percentage: 12 },
  { sector: "Education", attacks: 5, percentage: 5 },
]

export default function PhishingAwarenessHome() {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 animate-in slide-in-from-top duration-500">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary animate-pulse" />
              <div>
                <h1 className="text-xl font-bold text-foreground">PhishGuard</h1>
                <p className="text-sm text-muted-foreground">Stay Safe Online</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/phishing-types">
                <Button variant="outline" size="sm" className="hover:scale-105 transition-transform bg-transparent">
                  <Target className="h-4 w-4 mr-2" />
                  Phishing Types
                </Button>
              </Link>
              <Button variant="outline" size="sm">
                <BookOpen className="h-4 w-4 mr-2" />
                Resources
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 animate-in fade-in duration-1000">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4 animate-bounce">
            Cybersecurity Education
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-in slide-in-from-bottom duration-700">
            Protect Yourself from{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Phishing Attacks
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom duration-900">
            Learn to identify and avoid phishing scams with our interactive educational platform designed specifically
            for college students and cybersecurity awareness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom duration-1100">
            <Button size="lg" className="text-lg px-8 hover:scale-105 transition-transform">
              <Eye className="h-5 w-5 mr-2" />
              Start Learning
            </Button>
            <Link href="/phishing-types">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 bg-transparent hover:scale-105 transition-transform"
              >
                <ArrowRight className="h-5 w-5 mr-2" />
                Explore Phishing Types
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center animate-in fade-in duration-500 delay-100">
              <div className="text-3xl font-bold text-destructive mb-2 animate-pulse">83%</div>
              <p className="text-muted-foreground">of college students have received phishing emails</p>
            </div>
            <div className="text-center animate-in fade-in duration-500 delay-200">
              <div className="text-3xl font-bold text-primary mb-2">₹1.26T</div>
              <p className="text-muted-foreground">lost to phishing in India (2024)</p>
            </div>
            <div className="text-center animate-in fade-in duration-500 delay-300">
              <div className="text-3xl font-bold text-accent mb-2 animate-pulse">90%</div>
              <p className="text-muted-foreground">of data breaches start with phishing</p>
            </div>
            <div className="text-center animate-in fade-in duration-500 delay-400">
              <div className="text-3xl font-bold text-chart-4 mb-2">611K+</div>
              <p className="text-muted-foreground">phishing attacks reported in 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Phishing Types Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-in fade-in duration-700">
            <h3 className="text-3xl font-bold text-foreground mb-4">Types of Phishing Attacks</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Understanding different phishing techniques helps you stay protected against evolving cyber threats
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-l-destructive animate-in slide-in-from-left duration-500">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="h-6 w-6 text-destructive animate-pulse" />
                  <Badge variant="destructive">High Risk</Badge>
                </div>
                <CardTitle className="text-lg">Spear Phishing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Highly targeted attacks using personal information to deceive specific individuals or organizations.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="text-destructive font-bold">53%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Loss (₹):</span>
                    <span className="text-destructive font-bold">₹4.2L</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-l-orange-500 animate-in slide-in-from-left duration-700">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Globe className="h-6 w-6 text-orange-500" />
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    Medium Risk
                  </Badge>
                </div>
                <CardTitle className="text-lg">Clone Phishing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Legitimate emails are replicated with malicious links or attachments replacing the original content.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="text-orange-600 font-bold">31%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Loss (₹):</span>
                    <span className="text-orange-600 font-bold">₹2.8L</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-l-blue-500 animate-in slide-in-from-left duration-900">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Phone className="h-6 w-6 text-blue-500 animate-bounce" />
                  <Badge variant="outline" className="border-blue-500 text-blue-600">
                    Voice
                  </Badge>
                </div>
                <CardTitle className="text-lg">Vishing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Voice phishing using phone calls to trick victims into revealing sensitive information.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="text-blue-600 font-bold">22%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Loss (₹):</span>
                    <span className="text-blue-600 font-bold">₹1.9L</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-l-purple-500 animate-in slide-in-from-left duration-1100">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Mail className="h-6 w-6 text-purple-500" />
                  <Badge variant="outline" className="border-purple-500 text-purple-600">
                    Bulk
                  </Badge>
                </div>
                <CardTitle className="text-lg">Snowshoeing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Mass distribution of phishing emails across multiple IP addresses to avoid detection.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="text-purple-600 font-bold">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Loss (₹):</span>
                    <span className="text-purple-600 font-bold">₹85K</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/phishing-types">
              <Button size="lg" className="animate-pulse hover:scale-105 transition-transform">
                <ArrowRight className="h-5 w-5 mr-2" />
                Learn More About Each Type
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Understanding Phishing Attacks */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-in fade-in duration-700">
            <h3 className="text-3xl font-bold text-foreground mb-4">Understanding Phishing Attacks</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive analysis of phishing threats, their impact on businesses, and current trends in India
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* How Phishing Works */}
            <Card className="h-full hover:shadow-lg transition-shadow animate-in slide-in-from-left duration-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive animate-pulse" />
                  How Phishing Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 animate-in fade-in duration-500 delay-100">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 text-destructive text-sm flex items-center justify-center font-bold animate-pulse">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Initial Contact</h4>
                      <p className="text-sm text-muted-foreground">
                        Attackers send fraudulent emails, texts, or create fake websites mimicking legitimate
                        organizations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 animate-in fade-in duration-500 delay-200">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 text-destructive text-sm flex items-center justify-center font-bold animate-pulse">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Social Engineering</h4>
                      <p className="text-sm text-muted-foreground">
                        Create urgency, fear, or curiosity to manipulate victims into taking immediate action
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 animate-in fade-in duration-500 delay-300">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 text-destructive text-sm flex items-center justify-center font-bold animate-pulse">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Data Harvesting</h4>
                      <p className="text-sm text-muted-foreground">
                        Steal credentials, personal information, or install malware on victim's devices
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 animate-in fade-in duration-500 delay-400">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 text-destructive text-sm flex items-center justify-center font-bold animate-pulse">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Exploitation</h4>
                      <p className="text-sm text-muted-foreground">
                        Use stolen data for financial fraud, identity theft, or further cyberattacks
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Impact */}
            <Card className="h-full hover:shadow-lg transition-shadow animate-in slide-in-from-right duration-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Impact on Indian Businesses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-in fade-in duration-500 delay-100">
                    <span className="font-medium text-foreground">Financial Losses (2024)</span>
                    <span className="text-destructive font-bold">₹1.26 Trillion</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-in fade-in duration-500 delay-200">
                    <span className="font-medium text-foreground">Average Cost per Breach</span>
                    <span className="text-destructive font-bold">₹40.6 Crores</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-in fade-in duration-500 delay-300">
                    <span className="font-medium text-foreground">Recovery Time</span>
                    <span className="text-chart-4 font-bold">287 days avg</span>
                  </div>
                  <div className="space-y-2 mt-4">
                    <h4 className="font-semibold text-foreground">Common Business Consequences:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Data breaches and customer information theft</li>
                      <li>• Ransomware infections and system downtime</li>
                      <li>• Regulatory fines and legal consequences</li>
                      <li>• Reputation damage and customer trust loss</li>
                      <li>• Business email compromise (BEC) attacks</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Phishing Trends Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="animate-in slide-in-from-left duration-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-chart-1" />
                  Phishing Attacks Trend (2020-2024)
                </CardTitle>
                <CardDescription>Annual reported phishing attacks and business losses in India</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    attacks: {
                      label: "Attacks",
                      color: "hsl(var(--chart-1))",
                    },
                    businessLosses: {
                      label: "Losses (₹B)",
                      color: "hsl(var(--chart-4))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={phishingTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="attacks"
                        stroke="var(--color-chart-1)"
                        name="Attacks"
                        strokeWidth={3}
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="businessLosses"
                        stroke="var(--color-chart-4)"
                        name="Losses (₹B)"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Industry Targets Chart */}
            <Card className="animate-in slide-in-from-right duration-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-chart-2" />
                  Most Targeted Industries (2024)
                </CardTitle>
                <CardDescription>Percentage of phishing attacks by business sector in India</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    percentage: {
                      label: "Attacks (%)",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sectorData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="sector" type="category" width={80} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="percentage" fill="var(--color-chart-2)" name="Attacks (%)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Learning Modules */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Interactive Learning Modules</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master phishing detection through hands-on exercises and real-world examples
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                  <Badge variant="destructive">Essential</Badge>
                </div>
                <CardTitle>Spot the Red Flags</CardTitle>
                <CardDescription>
                  Learn to identify suspicious emails, URLs, and messages that indicate phishing attempts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Start Module</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Eye className="h-6 w-6 text-primary" />
                  <Badge variant="secondary">Interactive</Badge>
                </div>
                <CardTitle>Email Analysis Lab</CardTitle>
                <CardDescription>
                  Practice with real phishing email examples in a safe, controlled environment.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline">
                  Enter Lab
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="h-6 w-6 text-accent" />
                  <Badge variant="outline">Advanced</Badge>
                </div>
                <CardTitle>Defense Strategies</CardTitle>
                <CardDescription>
                  Discover tools and techniques to protect yourself and report phishing attempts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Quick Safety Tips</h3>
            <p className="text-lg text-muted-foreground">Essential guidelines to keep you safe from phishing attacks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Verify the Sender</h4>
                <p className="text-muted-foreground">
                  Always check the sender's email address carefully. Look for misspellings or suspicious domains.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Hover Before Clicking</h4>
                <p className="text-muted-foreground">
                  Hover over links to see the actual URL destination before clicking on any suspicious links.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Be Skeptical of Urgency</h4>
                <p className="text-muted-foreground">
                  Phishing emails often create false urgency. Take time to verify before taking action.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Use Two-Factor Authentication</h4>
                <p className="text-muted-foreground">
                  Enable 2FA on all important accounts to add an extra layer of security protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-8">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Join Thousands of Students Staying Safe Online
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Start your cybersecurity education journey today and become part of a community that prioritizes online
                safety.
              </p>
              <Button size="lg" className="text-lg px-8">
                Begin Your Training
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-semibold text-foreground">PhishGuard</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Educational project for cybersecurity awareness • Stay vigilant, stay safe
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
