import type { ServiceProvider, EmergencyRequest } from "./types"

export const mockProviders: ServiceProvider[] = [
  {
    id: "1",
    name: "John Martinez",
    profession: "Plumber",
    status: "Verified",
    email: "john.m@example.com",
  },
  {
    id: "2",
    name: "Sarah Thompson",
    profession: "Electrician",
    status: "Verified",
    email: "sarah.t@example.com",
  },
  {
    id: "3",
    name: "Mike Anderson",
    profession: "Plumber",
    status: "Pending",
    email: "mike.a@example.com",
  },
  {
    id: "4",
    name: "Emily Chen",
    profession: "Electrician",
    status: "Pending",
    email: "emily.c@example.com",
  },
]

export const mockRequests: EmergencyRequest[] = [
  {
    id: "1",
    title: "Burst Pipe in Kitchen",
    description: "Water leaking from pipe under the sink, need immediate assistance",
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
        createdAt: new Date(Date.now() - 1000 * 60 * 15),
      },
    ],
  },
  {
    id: "2",
    title: "Electrical Outlet Not Working",
    description: "Multiple outlets in living room stopped working suddenly",
    urgency: "High",
    status: "Open",
    clientId: "client-2",
    createdAt: new Date(Date.now() - 1000 * 60 * 120),
    quotes: [],
  },
  {
    id: "3",
    title: "Water Heater Maintenance",
    description: "Annual water heater check and maintenance needed",
    urgency: "Low",
    status: "Open",
    clientId: "client-3",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    quotes: [],
  },
]
