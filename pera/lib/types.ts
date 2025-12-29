export type UserRole = "client" | "provider" | "admin";

export interface ServiceProvider {
  id: string;
  name: string;
  profession: "Plumber" | "Electrician";
  status: "Pending" | "Verified";
  email: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: "$" | "$$" | "$$$";
  services: string[];
  responseTime: string;
  avatarUrl?: string;
}

export interface EmergencyRequest {
  id: string;
  title: string;
  description: string;
  urgency: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "In Progress" | "Completed";
  clientId: string;
  createdAt: Date;
  quotes: Quote[];
}

export interface Quote {
  id: string;
  providerId: string;
  providerName: string;
  amount: number;
  message: string;
  createdAt: Date;
}
