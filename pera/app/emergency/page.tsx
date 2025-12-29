"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Plus, AlertCircle, Clock } from "lucide-react";
import type { UserRole, EmergencyRequest, Quote } from "@/lib/types";
import { mockRequests } from "@/lib/mock-data";

export default function EmergencyBoard() {
  const [currentRole, setCurrentRole] = useState<UserRole>("client");
  const [requests, setRequests] = useState<EmergencyRequest[]>(mockRequests);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({
    title: "",
    description: "",
    urgency: "Medium" as EmergencyRequest["urgency"]
  });

  // Check if current user is a verified provider
  const isVerifiedProvider = currentRole === "provider";

  const handlePostRequest = () => {
    const request: EmergencyRequest = {
      id: Date.now().toString(),
      ...newRequest,
      status: "Open",
      clientId: "current-user",
      createdAt: new Date(),
      quotes: []
    };
    setRequests([request, ...requests]);
    setNewRequest({ title: "", description: "", urgency: "Medium" });
    setIsDialogOpen(false);
  };

  const handleSubmitQuote = (
    requestId: string,
    amount: string,
    message: string
  ) => {
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id === requestId) {
          const newQuote: Quote = {
            id: Date.now().toString(),
            providerId: "current-provider",
            providerName: "Current Provider",
            amount: Number.parseFloat(amount),
            message,
            createdAt: new Date()
          };
          return { ...req, quotes: [...req.quotes, newQuote] };
        }
        return req;
      })
    );
  };

  const getUrgencyColor = (urgency: EmergencyRequest["urgency"]) => {
    switch (urgency) {
      case "Critical":
        return "bg-destructive text-destructive-foreground";
      case "High":
        return "bg-warning text-warning-foreground";
      case "Medium":
        return "bg-secondary text-secondary-foreground";
      case "Low":
        return "bg-muted text-muted-foreground";
    }
  };

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <>
      <Navbar currentRole={currentRole} onRoleChange={setCurrentRole} />

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
              Emergency Board
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Real-time service requests and quotes
            </p>
          </div>

          {currentRole === "client" && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-primary text-primary-foreground w-full sm:w-auto">
                  <Plus className="h-4 w-4" />
                  Post Request
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card text-card-foreground max-w-[95vw] sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">
                    Post Emergency Request
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Describe your issue and get quotes from verified providers
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="text-card-foreground">
                      Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Burst Pipe in Kitchen"
                      value={newRequest.title}
                      onChange={(e) =>
                        setNewRequest({ ...newRequest, title: e.target.value })
                      }
                      className="bg-background text-foreground"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="description"
                      className="text-card-foreground"
                    >
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the issue in detail..."
                      value={newRequest.description}
                      onChange={(e) =>
                        setNewRequest({
                          ...newRequest,
                          description: e.target.value
                        })
                      }
                      className="min-h-24 bg-background text-foreground"
                    />
                  </div>

                  <div>
                    <Label htmlFor="urgency" className="text-card-foreground">
                      Urgency Level
                    </Label>
                    <Select
                      value={newRequest.urgency}
                      onValueChange={(value: EmergencyRequest["urgency"]) =>
                        setNewRequest({ ...newRequest, urgency: value })
                      }
                    >
                      <SelectTrigger
                        id="urgency"
                        className="bg-background text-foreground"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card">
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    className="bg-transparent"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handlePostRequest}
                    disabled={!newRequest.title}
                    className="bg-primary text-primary-foreground"
                  >
                    Post Request
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Request Cards */}
        <div className="space-y-4">
          {requests.length === 0 ? (
            <Card className="border-border bg-card">
              <CardContent className="py-12 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  No emergency requests at the moment
                </p>
              </CardContent>
            </Card>
          ) : (
            requests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                currentRole={currentRole}
                isVerifiedProvider={isVerifiedProvider}
                onSubmitQuote={handleSubmitQuote}
                formatTimeAgo={formatTimeAgo}
                getUrgencyColor={getUrgencyColor}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}

function RequestCard({
  request,
  currentRole,
  isVerifiedProvider,
  onSubmitQuote,
  formatTimeAgo,
  getUrgencyColor
}: {
  request: EmergencyRequest;
  currentRole: UserRole;
  isVerifiedProvider: boolean;
  onSubmitQuote: (requestId: string, amount: string, message: string) => void;
  formatTimeAgo: (date: Date) => string;
  getUrgencyColor: (urgency: EmergencyRequest["urgency"]) => string;
}) {
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteMessage, setQuoteMessage] = useState("");

  const handleSubmit = () => {
    if (quoteAmount && quoteMessage) {
      onSubmitQuote(request.id, quoteAmount, quoteMessage);
      setQuoteAmount("");
      setQuoteMessage("");
    }
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <CardTitle className="text-lg sm:text-xl text-card-foreground">
                {request.title}
              </CardTitle>
              <Badge className={getUrgencyColor(request.urgency)}>
                {request.urgency}
              </Badge>
              <Badge variant="outline" className="bg-transparent">
                {request.status}
              </Badge>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {request.description}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
            {formatTimeAgo(request.createdAt)}
          </div>
        </div>
      </CardHeader>

      {currentRole !== "admin" && (
        <CardContent className="p-4 sm:p-6 pt-0">
          <Accordion type="single" collapsible>
            <AccordionItem value="quotes" className="border-border">
              <AccordionTrigger className="text-card-foreground">
                View Quotes ({request.quotes.length})
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  {request.quotes.map((quote) => (
                    <div
                      key={quote.id}
                      className="p-3 sm:p-4 bg-muted/50 rounded-lg border border-border"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                        <span className="font-medium text-sm sm:text-base text-card-foreground">
                          {quote.providerName}
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-primary">
                          ${quote.amount}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {quote.message}
                      </p>
                      <span className="text-xs text-muted-foreground mt-2 block">
                        {formatTimeAgo(quote.createdAt)}
                      </span>
                    </div>
                  ))}

                  {isVerifiedProvider && (
                    <div className="pt-4 border-t border-border">
                      <h4 className="font-medium mb-3 text-card-foreground">
                        Submit Your Quote
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <Label
                            htmlFor={`amount-${request.id}`}
                            className="text-card-foreground"
                          >
                            Amount ($)
                          </Label>
                          <Input
                            id={`amount-${request.id}`}
                            type="number"
                            placeholder="250"
                            value={quoteAmount}
                            onChange={(e) => setQuoteAmount(e.target.value)}
                            className="bg-background text-foreground"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor={`message-${request.id}`}
                            className="text-card-foreground"
                          >
                            Message
                          </Label>
                          <Textarea
                            id={`message-${request.id}`}
                            placeholder="Describe your service offering..."
                            value={quoteMessage}
                            onChange={(e) => setQuoteMessage(e.target.value)}
                            className="bg-background text-foreground"
                          />
                        </div>
                        <Button
                          onClick={handleSubmit}
                          disabled={!quoteAmount || !quoteMessage}
                          className="w-full bg-primary text-primary-foreground"
                        >
                          Submit Quote
                        </Button>
                      </div>
                    </div>
                  )}

                  {!isVerifiedProvider && currentRole === "provider" && (
                    <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
                      <p className="text-sm sm:text-base text-warning-foreground">
                        You must be a verified provider to submit quotes.
                        Contact admin for verification.
                      </p>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      )}
    </Card>
  );
}
