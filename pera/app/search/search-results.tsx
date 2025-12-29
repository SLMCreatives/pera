"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { mockProviders } from "@/lib/mock-data";
import type { UserRole } from "@/lib/types";
import { MapPin, Star, Clock, DollarSign, Search, Filter } from "lucide-react";
import Link from "next/link";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";
  const category = searchParams.get("category") || "all";

  const [currentRole, setCurrentRole] = useState<UserRole>("client");
  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedProfession, setSelectedProfession] = useState<string>(
    category === "plumber"
      ? "Plumber"
      : category === "electrician"
      ? "Electrician"
      : "all"
  );
  const [sortBy, setSortBy] = useState<string>("rating");

  // Filter providers based on search and profession
  let filteredProviders = mockProviders.filter((provider) => {
    const matchesSearch =
      searchQuery === "" ||
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.services.some((service) =>
        service.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesProfession =
      selectedProfession === "all" ||
      provider.profession === selectedProfession;

    return matchesSearch && matchesProfession;
  });

  // Sort providers
  filteredProviders = filteredProviders.sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviewCount - a.reviewCount;
      case "price-low":
        return a.priceRange.length - b.priceRange.length;
      case "price-high":
        return b.priceRange.length - a.priceRange.length;
      default:
        return 0;
    }
  });

  const getPriceColor = (price: string) => {
    switch (price) {
      case "$":
        return "text-success";
      case "$$":
        return "text-warning";
      case "$$$":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <>
      <Navbar currentRole={currentRole} onRoleChange={setCurrentRole} />

      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-foreground">
            Find Service Providers
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {filteredProviders.length} provider
            {filteredProviders.length !== 1 ? "s" : ""} available
            {query && ` for "${query}"`}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 sm:mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, service, location..."
                className="pl-10 h-10 sm:h-11"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <Select
                value={selectedProfession}
                onValueChange={setSelectedProfession}
              >
                <SelectTrigger className="w-full sm:w-[180px] h-10 sm:h-11">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Services" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="Plumber">Plumbers</SelectItem>
                  <SelectItem value="Electrician">Electricians</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px] h-10 sm:h-11">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="reviews">Most Reviews</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredProviders.length === 0 ? (
          <Card className="border-border bg-card">
            <CardContent className="p-8 sm:p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-foreground">
                  No providers found
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-6">
                  Try adjusting your search or filters to find more results.
                </p>
                <Link href="/">
                  <Button variant="outline">Back to Home</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:gap-6">
            {filteredProviders.map((provider) => (
              <Card
                key={provider.id}
                className="border-border bg-card hover:shadow-lg transition-shadow overflow-hidden"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <span className="text-2xl sm:text-3xl font-bold text-primary">
                          {provider.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                    </div>

                    {/* Provider Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg sm:text-xl font-bold text-foreground">
                              {provider.name}
                            </h3>
                            {provider.status === "Verified" && (
                              <Badge className="bg-success/10 text-success border-success/20 text-xs">
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {provider.profession}
                          </p>
                        </div>

                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-warning text-warning" />
                          <span className="font-bold text-foreground">
                            {provider.rating}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            ({provider.reviewCount})
                          </span>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-muted-foreground truncate">
                            {provider.location}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-muted-foreground">
                            Responds in {provider.responseTime}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span
                            className={`font-semibold ${getPriceColor(
                              provider.priceRange
                            )}`}
                          >
                            {provider.priceRange}
                          </span>
                        </div>
                      </div>

                      {/* Services */}
                      <div className="mb-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          Services:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {provider.services.map((service, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs"
                            >
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button className="flex-1 sm:flex-initial bg-primary text-primary-foreground">
                          Request Quote
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 sm:flex-initial bg-transparent"
                        >
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
