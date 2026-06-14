"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Badge,
  Button,
} from "@/components/ui";
import {
  BarChart,
  TrendingUp,
  Activity,
  Wallet,
  PieChart,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-void flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } border-r border-white/10 bg-matter transition-all duration-300 hidden md:flex flex-col`}
      >
        <div className="h-20 border-b border-white/10 flex items-center justify-between px-4">
          {sidebarOpen && (
            <span className="font-heading font-bold text-lg">DeFi</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-stardust hover:text-bitcoin-orange transition-smooth"
          >
            ☰
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: BarChart, label: "Dashboard", href: "/dashboard" },
            { icon: Activity, label: "Trading", href: "/dashboard/trading" },
            { icon: Wallet, label: "Portfolio", href: "/dashboard/portfolio" },
            {
              icon: PieChart,
              label: "Analytics",
              href: "/dashboard/analytics",
            },
            { icon: Settings, label: "Settings", href: "/dashboard/settings" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-stardust hover:bg-white/10 hover:text-bitcoin-orange transition-smooth text-sm font-mono"
              >
                <Icon size={18} />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-stardust hover:bg-white/10 hover:text-bitcoin-orange transition-smooth text-sm font-mono">
            <LogOut size={18} />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="h-20 border-b border-white/10 bg-matter/50 backdrop-blur-sm flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-semibold text-xl">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="default" size="md">
              Live
            </Badge>
            <div className="w-10 h-10 rounded-full bg-gradient-bitcoin flex items-center justify-center text-sm">
              U
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}

export function DashboardContent() {
  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Portfolio Value", value: "$24,582.50", change: "+12.5%" },
          { label: "24h Volume", value: "$8,923.44", change: "+5.2%" },
          { label: "Total Profit", value: "$2,445.32", change: "+24.8%" },
          { label: "Open Orders", value: "4", change: "0%" },
        ].map((stat, idx) => (
          <Card key={idx} variant="flat" className="p-4">
            <div className="text-xs text-stardust font-mono mb-2">
              {stat.label}
            </div>
            <div className="text-2xl font-mono font-bold text-white mb-2">
              {stat.value}
            </div>
            <div
              className={`text-xs font-mono ${
                stat.change.includes("-") ? "text-red-400" : "text-bitcoin-gold"
              }`}
            >
              {stat.change} today
            </div>
          </Card>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <Card className="lg:col-span-2 p-6">
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
            <CardDescription>7-day performance breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-black/40 rounded-lg border border-white/5 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp
                  size={48}
                  className="mx-auto mb-4 text-bitcoin-orange/40"
                />
                <p className="text-stardust text-sm">
                  Chart integration example
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Trades */}
        <Card className="p-6">
          <CardHeader>
            <CardTitle className="text-lg">Recent Trades</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                pair: "BTC/USD",
                type: "Buy",
                amount: "0.5 BTC",
                price: "$21,450",
              },
              {
                pair: "ETH/USD",
                type: "Sell",
                amount: "5 ETH",
                price: "$1,850",
              },
              {
                pair: "SOL/USD",
                type: "Buy",
                amount: "100 SOL",
                price: "$24.50",
              },
            ].map((trade, idx) => (
              <div
                key={idx}
                className="p-3 bg-black/30 rounded-lg flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-mono font-semibold text-white">
                    {trade.pair}
                  </div>
                  <div className="text-stardust">{trade.amount}</div>
                </div>
                <div className="text-right">
                  <div
                    className={`font-mono font-semibold ${trade.type === "Buy" ? "text-bitcoin-gold" : "text-red-400"}`}
                  >
                    {trade.type}
                  </div>
                  <div className="text-stardust">{trade.price}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
