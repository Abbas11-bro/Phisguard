import { Shield, AlertTriangle, Target, Phone, Globe, Mail, ArrowLeft, TrendingUp, Eye, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import Link from "next/link"

// Detailed phishing type statistics
const phishingTypeStats = [
  { type: "Spear Phishing", attacks: 156000, successRate: 53, avgLoss: 420000, color: "#ef4444" },
  { type: "Clone Phishing", attacks: 134000, successRate: 31, avgLoss: 280000, color: "#f97316" },
  { type: "Vishing", attacks: 98000, successRate: 22, avgLoss: 190000, color: "#3b82f6" },
  { type: "Snowshoeing", attacks: 223000, successRate: 15, avgLoss: 85000, color: "#8b5cf6" },
]

const monthlyTrends = [
  { month: "Jan", spear: 12000, clone: 10500, vishing: 8200, snowshoeing: 18500 },
  { month: "Feb", spear: 13200, clone: 11200, vishing: 8800, snowshoeing: 19200 },
  { month: "Mar", spear: 14100, clone: 12000, vishing: 9100, snowshoeing: 20100 },
  { month: "Apr", spear: 13800, clone: 11800, vishing: 8900, snowshoeing: 19800 },
  { month: "May", spear: 15200, clone: 12800, vishing: 9500, snowshoeing: 21200 },
  { month: "Jun", spear: 14900, clone: 12500, vishing: 9300, snowshoeing: 20900 },
]

export default function PhishingTypesPage() {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 animate-in slide-in-from-top duration-500">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-primary animate-pulse" />
                <div>
                  <h1 className="text-xl font-bold text-foreground">Phishing Attack Types</h1>
                  <p className="text-sm text-muted-foreground">Detailed Analysis & Prevention</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 animate-in fade-in duration-1000">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="destructive" className="mb-4 animate-bounce">
            Threat Intelligence
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Master{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Phishing Detection
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Deep dive into different phishing attack vectors, their methodologies, and proven defense strategies
          </p>
        </div>
      </section>

      {/* Statistics Overview */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {phishingTypeStats.map((stat, index) => (
              <Card
                key={stat.type}
                className={`hover:shadow-lg transition-all duration-300 hover:scale-105 animate-in slide-in-from-bottom duration-500`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2" style={{ color: stat.color }}>
                      {(stat.attacks / 1000).toFixed(0)}K
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{stat.type} Attacks</p>
                    <div className="text-xs text-muted-foreground">
                      Success Rate:{" "}
                      <span className="font-bold" style={{ color: stat.color }}>
                        {stat.successRate}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Phishing Types */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-in fade-in duration-700">
            <h3 className="text-3xl font-bold text-foreground mb-4">Phishing Attack Breakdown</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive analysis of each phishing type with real-world examples and prevention strategies
            </p>
          </div>

          <div className="space-y-8">
            {/* Spear Phishing */}
            <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-destructive animate-in slide-in-from-left duration-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="h-8 w-8 text-destructive animate-pulse" />
                    <div>
                      <CardTitle className="text-2xl">Spear Phishing</CardTitle>
                      <CardDescription>Highly targeted, personalized attacks</CardDescription>
                    </div>
                  </div>
                  <Badge variant="destructive" className="text-lg px-4 py-2">
                    Critical Risk
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      How It Works
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Research target's social media and public information</li>
                      <li>• Create personalized, convincing messages</li>
                      <li>• Impersonate trusted contacts or organizations</li>
                      <li>• Use urgency and authority to bypass skepticism</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4 text-orange-500" />
                      Warning Signs
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Unexpected emails from "colleagues" or "executives"</li>
                      <li>• Requests for sensitive information or urgent actions</li>
                      <li>• Slight misspellings in sender's email domain</li>
                      <li>• Unusual language or tone from known contacts</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      Prevention
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Verify requests through alternative channels</li>
                      <li>• Implement multi-factor authentication</li>
                      <li>• Regular security awareness training</li>
                      <li>• Use email authentication protocols (DMARC)</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                  <p className="text-sm font-medium text-destructive mb-2">Real Example:</p>
                  <p className="text-sm text-muted-foreground italic">
                    "Hi [Name], I'm traveling and need you to urgently transfer ₹2,50,000 to this account for a client
                    payment. Please handle this immediately. - [CEO Name]"
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Clone Phishing */}
            <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500 animate-in slide-in-from-right duration-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="h-8 w-8 text-orange-500" />
                    <div>
                      <CardTitle className="text-2xl">Clone Phishing</CardTitle>
                      <CardDescription>Replicated legitimate emails with malicious content</CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-2 bg-orange-100 text-orange-700">
                    High Risk
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                      How It Works
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Copy legitimate emails from trusted sources</li>
                      <li>• Replace original links with malicious ones</li>
                      <li>• Maintain original formatting and branding</li>
                      <li>• Send from similar-looking domains</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4 text-orange-500" />
                      Warning Signs
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Duplicate emails from same organization</li>
                      <li>• Slight differences in sender domain</li>
                      <li>• Links that don't match expected destinations</li>
                      <li>• Unexpected attachments in familiar emails</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      Prevention
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Hover over links before clicking</li>
                      <li>• Check sender email addresses carefully</li>
                      <li>• Use email security gateways</li>
                      <li>• Verify unexpected communications</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="text-sm font-medium text-orange-700 mb-2">Real Example:</p>
                  <p className="text-sm text-muted-foreground italic">
                    A perfect copy of your bank's monthly statement email, but the "View Statement" button leads to a
                    fake banking site designed to steal your login credentials.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Vishing */}
            <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 animate-in slide-in-from-left duration-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Phone className="h-8 w-8 text-blue-500 animate-bounce" />
                    <div>
                      <CardTitle className="text-2xl">Vishing (Voice Phishing)</CardTitle>
                      <CardDescription>Phone-based social engineering attacks</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-lg px-4 py-2 border-blue-500 text-blue-600">
                    Medium Risk
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-blue-500" />
                      How It Works
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Cold calls impersonating legitimate organizations</li>
                      <li>• Create false emergencies or account issues</li>
                      <li>• Use caller ID spoofing to appear legitimate</li>
                      <li>• Pressure victims for immediate information</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4 text-blue-500" />
                      Warning Signs
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Unsolicited calls asking for personal information</li>
                      <li>• High-pressure tactics and urgency</li>
                      <li>• Requests for passwords or PINs over phone</li>
                      <li>• Threats of account closure or legal action</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      Prevention
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Never give personal info over unsolicited calls</li>
                      <li>• Hang up and call back using official numbers</li>
                      <li>• Use call blocking and screening features</li>
                      <li>• Verify caller identity through other channels</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-700 mb-2">Real Example:</p>
                  <p className="text-sm text-muted-foreground italic">
                    "This is from your bank's fraud department. We've detected suspicious activity on your account.
                    Please verify your debit card number and PIN immediately to prevent account closure."
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Snowshoeing */}
            <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500 animate-in slide-in-from-right duration-900">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-8 w-8 text-purple-500" />
                    <div>
                      <CardTitle className="text-2xl">Snowshoeing</CardTitle>
                      <CardDescription>Mass distribution across multiple IP addresses</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-lg px-4 py-2 border-purple-500 text-purple-600">
                    Volume Attack
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-purple-500" />
                      How It Works
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Distribute emails across many IP addresses</li>
                      <li>• Send low volumes from each IP to avoid detection</li>
                      <li>• Use botnets and compromised servers</li>
                      <li>• Bypass reputation-based email filters</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4 text-purple-500" />
                      Warning Signs
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Generic, mass-produced email content</li>
                      <li>• Poor grammar and spelling errors</li>
                      <li>• Generic greetings like "Dear Customer"</li>
                      <li>• Suspicious attachments or links</li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-500" />
                      Prevention
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Use advanced email security solutions</li>
                      <li>• Implement content-based filtering</li>
                      <li>• Regular security awareness training</li>
                      <li>• Report suspicious emails to IT security</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-sm font-medium text-purple-700 mb-2">Real Example:</p>
                  <p className="text-sm text-muted-foreground italic">
                    Mass emails claiming "You've won ₹10 lakhs in our lottery! Click here to claim your prize now!" sent
                    from hundreds of different IP addresses to millions of recipients.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Monthly Trends Chart */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">2024 Attack Trends by Type</h3>
            <p className="text-lg text-muted-foreground">Monthly distribution of different phishing attack types</p>
          </div>

          <Card className="animate-in fade-in duration-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-chart-1" />
                Monthly Phishing Attack Distribution
              </CardTitle>
              <CardDescription>Attacks reported per month by type (January - June 2024)</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  spear: {
                    label: "Spear Phishing",
                    color: "hsl(var(--chart-1))",
                  },
                  clone: {
                    label: "Clone Phishing",
                    color: "hsl(var(--chart-2))",
                  },
                  vishing: {
                    label: "Vishing",
                    color: "hsl(var(--chart-3))",
                  },
                  snowshoeing: {
                    label: "Snowshoeing",
                    color: "hsl(var(--chart-4))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="spear" fill="hsl(var(--chart-1))" name="Spear Phishing" />
                    <Bar dataKey="clone" fill="hsl(var(--chart-2))" name="Clone Phishing" />
                    <Bar dataKey="vishing" fill="hsl(var(--chart-3))" name="Vishing" />
                    <Bar dataKey="snowshoeing" fill="hsl(var(--chart-4))" name="Snowshoeing" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="border-primary/20 bg-primary/5 animate-in fade-in duration-700">
            <CardContent className="pt-8">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Test Your Knowledge?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Now that you understand different phishing types, practice identifying them with our interactive
                simulations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button size="lg" className="text-lg px-8 hover:scale-105 transition-transform">
                    <Eye className="h-5 w-5 mr-2" />
                    Take the Quiz
                  </Button>
                </Link>
                <Link href="/">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 hover:scale-105 transition-transform bg-transparent"
                  >
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              </div>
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
              <span className="font-semibold text-foreground">PhishGuard - Phishing Types</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Educational project for cybersecurity awareness • Stay informed, stay protected
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
