"use client";

import { Button } from "@/components/ui";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-void/80 backdrop-blur-sm">
      <nav className="container-defi py-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-heading font-bold text-xl text-white"
        >
          <div className="h-8 w-8 bg-gradient-bitcoin rounded-full flex items-center justify-center">
            <span className="text-xs font-mono">👟</span>
          </div>
          <span>SNEAKER</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          <Link
            href="#features"
            className="text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Sản Phẩm
          </Link>
          <Link
            href="#how-it-works"
            className="text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Cách Mua
          </Link>
          <Link
            href="#pricing"
            className="text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Bộ Sưu Tập
          </Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="md">
            Đăng Nhập
          </Button>
          <Button variant="primary" size="md">
            Mua Ngay
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-bitcoin-orange transition-smooth"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-matter p-4 space-y-4">
          <Link
            href="#features"
            className="block text-sm text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Sản Phẩm
          </Link>
          <Link
            href="#how-it-works"
            className="block text-sm text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Cách Mua
          </Link>
          <Link
            href="#pricing"
            className="block text-sm text-muted hover:text-bitcoin-orange transition-smooth"
          >
            Bộ Sưu Tập
          </Link>
          <div className="pt-4 space-y-2 flex flex-col gap-2">
            <Button variant="ghost" size="md" className="w-full">
              Sign In
            </Button>
            <Button variant="primary" size="md" className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
