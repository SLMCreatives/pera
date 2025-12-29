"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Wrench, User, Menu } from "lucide-react";

type UserRole = "client" | "provider" | "admin";

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function Navbar({ currentRole, onRoleChange }: NavbarProps) {
  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "client":
        return "Client";
      case "provider":
        return "Provider";
      case "admin":
        return "Admin";
    }
  };

  return (
    <nav className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Wrench className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-foreground">
              PERApp
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Find Service
            </Link>
            <Link
              href="/emergency"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Emergency Board
            </Link>
            {currentRole === "admin" && (
              <Link
                href="/admin"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Admin Panel
              </Link>
            )}
            <Link
              href="/account"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Account
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="md:hidden">
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Navigation</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="w-full cursor-pointer">
                    Find Service
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/emergency" className="w-full cursor-pointer">
                    Emergency Board
                  </Link>
                </DropdownMenuItem>
                {currentRole === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="w-full cursor-pointer">
                      Admin Panel
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/account" className="w-full cursor-pointer">
                    Account
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="gap-2 bg-transparent text-xs sm:text-sm"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {getRoleLabel(currentRole)}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onRoleChange("client")}>
                  Client
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onRoleChange("provider")}>
                  Provider
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onRoleChange("admin")}>
                  Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
