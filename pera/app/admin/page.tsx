"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Users, CheckCircle, Clock } from "lucide-react"
import type { UserRole, ServiceProvider } from "@/lib/types"
import { mockProviders } from "@/lib/mock-data"

export default function AdminDashboard() {
  const [currentRole, setCurrentRole] = useState<UserRole>("admin")
  const [providers, setProviders] = useState<ServiceProvider[]>(mockProviders)

  const handleVerifyToggle = (providerId: string) => {
    setProviders((prev) =>
      prev.map((provider) => {
        if (provider.id === providerId) {
          return {
            ...provider,
            status: provider.status === "Verified" ? "Pending" : "Verified",
          }
        }
        return provider
      }),
    )
  }

  const verifiedCount = providers.filter((p) => p.status === "Verified").length
  const pendingCount = providers.filter((p) => p.status === "Pending").length

  return (
    <>
      <Navbar currentRole={currentRole} onRoleChange={setCurrentRole} />

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage service providers and verify accounts</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Providers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{providers.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active service providers</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Verified</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{verifiedCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Ready to take jobs</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-card-foreground">{pendingCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting verification</p>
            </CardContent>
          </Card>
        </div>

        {/* Providers Table */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl text-card-foreground">Service Providers</CardTitle>
          </CardHeader>
          <CardContent className="p-0 sm:p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-xs sm:text-sm">Name</TableHead>
                    <TableHead className="text-muted-foreground text-xs sm:text-sm hidden sm:table-cell">
                      Email
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs sm:text-sm">Profession</TableHead>
                    <TableHead className="text-muted-foreground text-xs sm:text-sm">Status</TableHead>
                    <TableHead className="text-right text-muted-foreground text-xs sm:text-sm">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {providers.map((provider) => (
                    <TableRow key={provider.id} className="border-border">
                      <TableCell className="font-medium text-card-foreground text-xs sm:text-sm">
                        {provider.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs sm:text-sm hidden sm:table-cell">
                        {provider.email}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            provider.profession === "Plumber"
                              ? "bg-primary/10 text-primary border-primary/20"
                              : "bg-secondary/10 text-secondary border-secondary/20"
                          }`}
                        >
                          {provider.profession}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs ${
                            provider.status === "Verified"
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-warning/10 text-warning border-warning/20"
                          }`}
                        >
                          {provider.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2 sm:gap-3">
                          <span className="text-xs sm:text-sm text-muted-foreground hidden sm:inline">
                            {provider.status === "Verified" ? "Verified" : "Verify"}
                          </span>
                          <Switch
                            checked={provider.status === "Verified"}
                            onCheckedChange={() => handleVerifyToggle(provider.id)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
