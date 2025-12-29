"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { User, MapPin, Clock, DollarSign, FileText, Save } from "lucide-react"
import type { UserRole } from "@/lib/types"

export default function AccountSettings() {
  const [currentRole, setCurrentRole] = useState<UserRole>("client")

  // Mock client data
  const [clientProfile, setClientProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "(555) 123-4567",
    address: "123 Main St, Apt 4B",
    city: "San Francisco",
    zipCode: "94102",
  })

  const clientHistory = [
    {
      id: "1",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
      service: "Plumbing",
      provider: "John Martinez",
      status: "Completed",
      amount: 250,
    },
    {
      id: "2",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
      service: "Electrical",
      provider: "Sarah Thompson",
      status: "Completed",
      amount: 180,
    },
    {
      id: "3",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
      service: "Plumbing",
      provider: "John Martinez",
      status: "Completed",
      amount: 320,
    },
  ]

  // Mock provider data
  const [providerProfile, setProviderProfile] = useState({
    name: "John Martinez",
    email: "john.m@example.com",
    phone: "(555) 987-6543",
    profession: "Plumber",
    licenseNumber: "PL-12345",
    yearsExperience: "10",
    bio: "Experienced plumber specializing in emergency repairs and installations. Available 24/7 for urgent issues.",
  })

  const providerServices = [
    { id: "1", name: "Emergency Plumbing", basePrice: 200 },
    { id: "2", name: "Pipe Installation", basePrice: 300 },
    { id: "3", name: "Drain Cleaning", basePrice: 150 },
    { id: "4", name: "Water Heater Repair", basePrice: 250 },
  ]

  const providerHistory = [
    {
      id: "1",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      client: "Alex Johnson",
      service: "Burst Pipe Repair",
      status: "Completed",
      amount: 250,
    },
    {
      id: "2",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
      client: "Sarah Lee",
      service: "Water Heater Installation",
      status: "Completed",
      amount: 450,
    },
    {
      id: "3",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15),
      client: "Mike Brown",
      service: "Drain Cleaning",
      status: "Completed",
      amount: 150,
    },
  ]

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  const handleSaveClient = () => {
    console.log("[v0] Saving client profile:", clientProfile)
  }

  const handleSaveProvider = () => {
    console.log("[v0] Saving provider profile:", providerProfile)
  }

  return (
    <>
      <Navbar currentRole={currentRole} onRoleChange={setCurrentRole} />

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">Account Settings</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {currentRole === "client"
              ? "Manage your profile and view service history"
              : "Manage your business profile and services"}
          </p>
        </div>

        {currentRole === "client" ? (
          <div className="space-y-6">
            {/* Client Profile */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={clientProfile.name}
                      onChange={(e) => setClientProfile({ ...clientProfile, name: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={clientProfile.email}
                      onChange={(e) => setClientProfile({ ...clientProfile, email: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={clientProfile.phone}
                      onChange={(e) => setClientProfile({ ...clientProfile, phone: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-medium text-sm sm:text-base">Location Settings</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      value={clientProfile.address}
                      onChange={(e) => setClientProfile({ ...clientProfile, address: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={clientProfile.city}
                      onChange={(e) => setClientProfile({ ...clientProfile, city: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={clientProfile.zipCode}
                      onChange={(e) => setClientProfile({ ...clientProfile, zipCode: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSaveClient}
                  className="w-full sm:w-auto gap-2 bg-primary text-primary-foreground"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* Client Service History */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Clock className="h-5 w-5" />
                  Service History
                </CardTitle>
                <CardDescription>Your past service requests and completed jobs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-transparent">
                        <TableHead className="text-xs sm:text-sm">Date</TableHead>
                        <TableHead className="text-xs sm:text-sm">Service</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Provider</TableHead>
                        <TableHead className="text-xs sm:text-sm">Status</TableHead>
                        <TableHead className="text-right text-xs sm:text-sm">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clientHistory.map((job) => (
                        <TableRow key={job.id} className="border-border">
                          <TableCell className="text-xs sm:text-sm">{formatDate(job.date)}</TableCell>
                          <TableCell className="text-xs sm:text-sm font-medium">{job.service}</TableCell>
                          <TableCell className="text-xs sm:text-sm text-muted-foreground hidden sm:table-cell">
                            {job.provider}
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-success/10 text-success border-success/20 text-xs">{job.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right font-medium text-xs sm:text-sm">${job.amount}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Provider Profile */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <User className="h-5 w-5" />
                  Business Profile
                </CardTitle>
                <CardDescription>Manage your professional details and credentials</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="providerName">Full Name</Label>
                    <Input
                      id="providerName"
                      value={providerProfile.name}
                      onChange={(e) => setProviderProfile({ ...providerProfile, name: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="providerEmail">Email</Label>
                    <Input
                      id="providerEmail"
                      type="email"
                      value={providerProfile.email}
                      onChange={(e) => setProviderProfile({ ...providerProfile, email: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="providerPhone">Phone</Label>
                    <Input
                      id="providerPhone"
                      value={providerProfile.phone}
                      onChange={(e) => setProviderProfile({ ...providerProfile, phone: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="profession">Profession</Label>
                    <Input
                      id="profession"
                      value={providerProfile.profession}
                      onChange={(e) => setProviderProfile({ ...providerProfile, profession: e.target.value })}
                      className="bg-background"
                      disabled
                    />
                  </div>
                  <div>
                    <Label htmlFor="license">License Number</Label>
                    <Input
                      id="license"
                      value={providerProfile.licenseNumber}
                      onChange={(e) => setProviderProfile({ ...providerProfile, licenseNumber: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      value={providerProfile.yearsExperience}
                      onChange={(e) => setProviderProfile({ ...providerProfile, yearsExperience: e.target.value })}
                      className="bg-background"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={providerProfile.bio}
                      onChange={(e) => setProviderProfile({ ...providerProfile, bio: e.target.value })}
                      className="bg-background min-h-24"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSaveProvider}
                  className="w-full sm:w-auto gap-2 bg-primary text-primary-foreground"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* Provider Services & Pricing */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <DollarSign className="h-5 w-5" />
                  Services & Pricing
                </CardTitle>
                <CardDescription>Manage your service offerings and base prices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {providerServices.map((service) => (
                    <div
                      key={service.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-muted/50 rounded-lg border border-border"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm sm:text-base text-card-foreground">{service.name}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-primary">${service.basePrice}</span>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                    Add New Service
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Provider Job History */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <FileText className="h-5 w-5" />
                  Job History
                </CardTitle>
                <CardDescription>Your completed jobs and earnings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-transparent">
                        <TableHead className="text-xs sm:text-sm">Date</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Client</TableHead>
                        <TableHead className="text-xs sm:text-sm">Service</TableHead>
                        <TableHead className="text-xs sm:text-sm">Status</TableHead>
                        <TableHead className="text-right text-xs sm:text-sm">Earned</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {providerHistory.map((job) => (
                        <TableRow key={job.id} className="border-border">
                          <TableCell className="text-xs sm:text-sm">{formatDate(job.date)}</TableCell>
                          <TableCell className="text-xs sm:text-sm text-muted-foreground hidden sm:table-cell">
                            {job.client}
                          </TableCell>
                          <TableCell className="text-xs sm:text-sm font-medium">{job.service}</TableCell>
                          <TableCell>
                            <Badge className="bg-success/10 text-success border-success/20 text-xs">{job.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right font-medium text-xs sm:text-sm">${job.amount}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Earnings (Last 30 days)</span>
                    <span className="text-xl font-bold text-primary">$850</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
