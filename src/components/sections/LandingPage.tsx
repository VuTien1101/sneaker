"use client";

import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Collections } from "@/components/sections/Collections";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Trust } from "@/components/sections/Trust";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Button } from "@/components/ui";
import { Mail, Github, Twitter } from "lucide-react";

export function LandingPage() {
  return (
    <main className="relative">
      {/* Hero */}
      <Hero />

      {/* Features */}
      <Features />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Collections */}
      <Collections />

      {/* How It Works */}
      <HowItWorks />

      {/* Trust/Stats */}
      <Trust />

      {/* Testimonials */}
      <Testimonials />

      {/* Pricing */}
      <Pricing />

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-void">
        <div className="container-defi">
          {/* Background gradient blur */}
          <div className="absolute inset-0 bg-gradient-bitcoin rounded-full radial-blur-bg left-1/3 -top-1/4 w-96 h-96" />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
            <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
              Sẵn Sàng Mua <span className="gradient-text">Giày?</span>
            </h2>

            <p className="text-lg text-stardust">
              Tham gia cộng đồng hơn 500K khách hàng. Đặt hàng trong 2 phút và
              nhận giày trong 1-2 ngày.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Button variant="primary" size="lg">
                Mua Ngay
              </Button>
              <Button variant="outline" size="lg">
                Xem Bộ Sưu Tập
              </Button>
            </div>

            {/* Social proof */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-stardust">
              <div>⭐ 4.9/5 từ 2,400+ đánh giá</div>
              <div className="hidden sm:block w-px h-6 bg-white/10" />
              <div>🏆 Cửa hàng Sneaker Hàng Đầu Năm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-24 bg-matter border-t border-white/5">
        <div className="container-defi">
          <div className="max-w-md mx-auto text-center space-y-6">
            <h3 className="font-heading font-semibold text-2xl">
              Cập Nhật Khuyến Mãi
            </h3>
            <p className="text-stardust text-sm">
              Nhận thông tin về bộ sưu tập mới, khuyến mãi độc quyền và tips
              chọn giày gửi tới email.
            </p>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="email@example.com"
                className="flex-1 bg-black/50 border-b-2 border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:outline-none focus-visible:border-bitcoin-orange"
              />
              <Button variant="primary" size="md">
                Đăng Ký
              </Button>
            </div>

            <div className="flex items-center justify-center gap-4 pt-4">
              <a
                href="#"
                className="text-stardust hover:text-bitcoin-orange transition-smooth"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-stardust hover:text-bitcoin-orange transition-smooth"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-stardust hover:text-bitcoin-orange transition-smooth"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
