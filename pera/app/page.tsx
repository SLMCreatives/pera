"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Wrench,
  Zap,
  Clock,
  Shield,
  Star,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import type { UserRole } from "@/lib/types";

export default function Home() {
  const [currentRole, setCurrentRole] = useState<UserRole>("client");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push("/search");
    }
  };

  const handleCategoryClick = (category: "plumber" | "electrician") => {
    router.push(`/search?category=${category}`);
  };

  return (
    <>
      <Navbar currentRole={currentRole} onRoleChange={setCurrentRole} />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-accent/30 to-background py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs sm:text-sm">
              Trusted by 10,000+ Customers
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance text-foreground">
              Find Trusted Service Professionals in Minutes
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 text-balance leading-relaxed px-2">
              Connect with verified plumbers and electricians for emergency
              repairs and scheduled maintenance. Fast, reliable, and
              professional service when you need it most.
            </p>

            {/* Search Bar */}
            <div className="flex flex-col gap-3 max-w-2xl mx-auto mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for plumbers, electricians..."
                  className="pl-9 sm:pl-10 h-11 sm:h-12 bg-card border-border text-sm sm:text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button
                size="lg"
                className="h-11 sm:h-12 px-6 sm:px-8 bg-primary text-primary-foreground text-sm sm:text-base w-full sm:w-auto"
                onClick={handleSearch}
              >
                Search
              </Button>
            </div>

            <Link href="/emergency">
              <Button
                variant="outline"
                className="gap-2 bg-transparent text-sm sm:text-base"
              >
                Or post an emergency request
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-foreground">
              Browse by Service
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Choose the type of service you need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer border-border bg-card group"
              onClick={() => handleCategoryClick("plumber")}
            >
              <CardContent className="p-6 sm:p-8">
                <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Wrench className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-card-foreground">
                  Plumbing Services
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                  Emergency repairs, installations, maintenance, and inspections
                  by licensed plumbers
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Leak repairs & pipe replacement
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Drain cleaning & unclogging
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Water heater installation
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer border-border bg-card group"
              onClick={() => handleCategoryClick("electrician")}
            >
              <CardContent className="p-6 sm:p-8">
                <div className="bg-secondary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Zap className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-card-foreground">
                  Electrical Services
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                  Expert electrical work for residential and commercial
                  properties by certified electricians
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Wiring & rewiring services
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Outlet & switch installation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Panel upgrades & safety checks
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-success/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-success" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                Verified Professionals
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                All service providers are background-checked and verified
              </p>
            </div>

            <div className="text-center">
              <div className="bg-warning/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 sm:h-8 sm:w-8 text-warning" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                Fast Response
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Get quotes within minutes for urgent service requests
              </p>
            </div>

            <div className="text-center sm:col-span-2 md:col-span-1">
              <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                Quality Guaranteed
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Rated 4.9/5 stars by thousands of satisfied customers
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
