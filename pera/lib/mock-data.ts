import type { ServiceProvider, EmergencyRequest } from "./types";

export const mockProviders: ServiceProvider[] = [
  {
    id: "1",
    name: "John Martinez",
    profession: "Plumber",
    status: "Verified",
    email: "john.m@example.com",
    location: "Damansara, Selangor",
    rating: 4.9,
    reviewCount: 127,
    priceRange: "$$",
    services: ["Emergency repairs", "Pipe installation", "Drain cleaning"],
    responseTime: "30 min"
  },
  {
    id: "2",
    name: "Sarah Thompson",
    profession: "Electrician",
    status: "Verified",
    email: "sarah.t@example.com",
    location: "Port Klang, Selangor",
    rating: 4.8,
    reviewCount: 94,
    priceRange: "$$",
    services: ["Wiring", "Panel upgrades", "Outlet installation"],
    responseTime: "45 min"
  },
  {
    id: "3",
    name: "Mike Anderson",
    profession: "Plumber",
    status: "Pending",
    email: "mike.a@example.com",
    location: "Ampang, Kuala Lumpur",
    rating: 4.7,
    reviewCount: 56,
    priceRange: "$",
    services: ["Water heater repair", "Leak detection", "Faucet installation"],
    responseTime: "1 hour"
  },
  {
    id: "4",
    name: "Emily Chen",
    profession: "Electrician",
    status: "Pending",
    email: "emily.c@example.com",
    location: "Cheras, Kuala Lumpur",
    rating: 4.6,
    reviewCount: 42,
    priceRange: "$",
    services: [
      "Lighting installation",
      "Electrical inspection",
      "Ceiling fan installation"
    ],
    responseTime: "1 hour"
  },
  {
    id: "5",
    name: "David Rodriguez",
    profession: "Plumber",
    status: "Verified",
    email: "david.r@example.com",
    location: "Bangsar, Kuala Lumpur",
    rating: 5.0,
    reviewCount: 203,
    priceRange: "$$$",
    services: [
      "Complete remodels",
      "Sewer line repair",
      "Gas line installation"
    ],
    responseTime: "15 min"
  },
  {
    id: "6",
    name: "Lisa Park",
    profession: "Electrician",
    status: "Verified",
    email: "lisa.p@example.com",
    location: "Cyberjaya, Selangor",
    rating: 4.9,
    reviewCount: 156,
    priceRange: "$$$",
    services: [
      "Smart home installation",
      "EV charger setup",
      "Solar panel integration"
    ],
    responseTime: "20 min"
  },
  {
    id: "7",
    name: "Robert Wilson",
    profession: "Plumber",
    status: "Verified",
    email: "robert.w@example.com",
    location: "Subang Jaya, Selangor",
    rating: 4.8,
    reviewCount: 88,
    priceRange: "$$",
    services: [
      "Bathroom plumbing",
      "Kitchen installations",
      "Water filtration"
    ],
    responseTime: "40 min"
  },
  {
    id: "8",
    name: "Jennifer Lee",
    profession: "Electrician",
    status: "Verified",
    email: "jennifer.l@example.com",
    location: "Putrajaya, Selangor",
    rating: 4.7,
    reviewCount: 71,
    priceRange: "$$",
    services: ["Commercial wiring", "Security systems", "Troubleshooting"],
    responseTime: "50 min"
  }
];

export const mockRequests: EmergencyRequest[] = [
  {
    id: "1",
    title: "Burst Pipe in Kitchen",
    description:
      "Water leaking from pipe under the sink, need immediate assistance",
    urgency: "Critical",
    status: "Open",
    clientId: "client-1",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    quotes: [
      {
        id: "q1",
        providerId: "1",
        providerName: "John Martinez",
        amount: 250,
        message: "I can be there within 30 minutes. Emergency plumbing repair.",
        createdAt: new Date(Date.now() - 1000 * 60 * 15)
      }
    ]
  },
  {
    id: "2",
    title: "Electrical Outlet Not Working",
    description: "Multiple outlets in living room stopped working suddenly",
    urgency: "High",
    status: "Open",
    clientId: "client-2",
    createdAt: new Date(Date.now() - 1000 * 60 * 120),
    quotes: []
  },
  {
    id: "3",
    title: "Water Heater Maintenance",
    description: "Annual water heater check and maintenance needed",
    urgency: "Low",
    status: "Open",
    clientId: "client-3",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    quotes: []
  }
];
