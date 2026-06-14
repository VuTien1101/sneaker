"use client";

import { Button, Card, CardContent, Badge } from "@/components/ui";
import { Zap, Lock, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void pt-20 md:pt-0">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern" />

      {/* Radial blur backgrounds */}
      <div
        className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-bitcoin-orange rounded-full radial-blur-bg"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-bitcoin-gold rounded-full radial-blur-bg opacity-5" />

      <div className="container-defi relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="default" size="md">
                <Zap size={14} className="mr-2" />
                Giảm 30% Ngay
              </Badge>

              <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
                Bước đi{" "}
                <span className="gradient-text">
                  tạo nên dấu ấn của riêng bạn
                </span>
              </h1>

              <p className="text-lg md:text-xl text-stardust leading-relaxed max-w-lg">
                Khám phá bộ sưu tập giày sneaker, thể thao và casual hàng hiệu.
                Chất lượng đảm bảo, giá cạnh tranh.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Mua Ngay
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Xem Bộ Sưu Tập
              </Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <div className="font-mono font-bold text-2xl text-bitcoin-orange">
                  50K+
                </div>
                <div className="text-xs text-stardust">Sản Phẩm</div>
              </div>
              <div>
                <div className="font-mono font-bold text-2xl text-bitcoin-gold">
                  500K+
                </div>
                <div className="text-xs text-stardust">Khách Hàng</div>
              </div>
              <div>
                <div className="font-mono font-bold text-2xl text-bitcoin-orange">
                  1.2M
                </div>
                <div className="text-xs text-stardust">Đơn Hàng</div>
              </div>
            </div>
          </div>

          {/* Right Visual - 3D Orb */}
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px] flex items-center justify-center">
            {/* Animated 3D Orb */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Center glow */}
              <div className="absolute w-32 h-32 bg-bitcoin-orange rounded-full blur-3xl opacity-20 animate-pulse" />

              {/* Outer rotating ring */}
              <div
                className="absolute w-48 h-48 border-2 border-bitcoin-orange/30 rounded-full animate-[spin_10s_linear_infinite]"
                style={{ borderTop: "2px solid rgba(247, 147, 26, 0.8)" }}
              />

              {/* Inner rotating ring (reverse) */}
              <div
                className="absolute w-32 h-32 border-2 border-bitcoin-gold/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"
                style={{ borderRight: "2px solid rgba(255, 214, 0, 0.6)" }}
              />

              {/* Center sphere */}
              <div className="relative w-24 h-24 bg-gradient-bitcoin rounded-full shadow-[0_0_40px_rgba(247,147,26,0.8)] flex items-center justify-center">
                <span className="text-2xl">₿</span>
              </div>

              {/* Floating stat cards around orb */}
              <div
                className="absolute -top-16 left-0 animate-bounce"
                style={{ animationDelay: "0s" }}
              >
                <Card variant="glass" className="p-4 w-40">
                  <div className="flex items-center gap-3">
                    <TrendingUp size={16} className="text-bitcoin-gold" />
                    <div className="text-xs">
                      <div className="font-mono font-bold text-bitcoin-gold">
                        New Arrivals
                      </div>
                      <div className="text-stardust text-xs">
                        Latest Collection
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <div
                className="absolute -bottom-12 right-0 animate-bounce"
                style={{ animationDelay: "0.2s" }}
              >
                <Card variant="glass" className="p-4 w-40">
                  <div className="flex items-center gap-3">
                    <Lock size={16} className="text-bitcoin-orange" />
                    <div className="text-xs">
                      <div className="font-mono font-bold text-bitcoin-orange">
                        Free Shipping
                      </div>
                      <div className="text-stardust text-xs">
                        Orders Over 500K
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
