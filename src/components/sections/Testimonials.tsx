"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Nguyễn Văn A",
    role: "Khách hàng thường xuyên",
    avatar: "👤",
    content:
      "Giày chính hãng, giao hàng nhanh. Tôi đã mua 5 lần và mỗi lần đều hài lòng. Sẽ tiếp tục ủng hộ!",
    rating: 5,
  },
  {
    name: "Trần Thị B",
    role: "Sneaker Enthusiast",
    avatar: "👤",
    content:
      "Bộ sưu tập đa dạng, service tốt. Nhân viên tư vấn rất nhiệt tình giúp tôi chọn size phù hợp.",
    rating: 5,
  },
  {
    name: "Lê Minh C",
    role: "Designer",
    avatar: "👤",
    content:
      "Giá cả cạnh tranh so với các shop khác. Giao hàng đúng hẹn, đóng gói cẩn thận. Top 3 shop uy tín!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-void">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Khách Hàng Nói <span className="gradient-text">Về Chúng Tôi</span>
          </h2>
          <p className="text-lg text-stardust">
            Hơn 500K khách hàng tin tưởng chúng tôi. Đây là những đánh giá thực
            từ họ.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} variant="glass" className="p-6">
              <CardHeader className="p-0 mb-4">
                <Quote size={20} className="text-bitcoin-gold mb-2" />
              </CardHeader>

              <CardContent className="p-0 mb-6">
                <p className="text-white leading-relaxed mb-4 text-sm">
                  "{testimonial.content}"
                </p>

                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-bitcoin-gold">
                      ⭐
                    </span>
                  ))}
                </div>
              </CardContent>

              {/* Author */}
              <div className="border-t border-white/10 pt-4 flex items-center gap-3">
                <div className="text-2xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-mono font-semibold text-sm text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-stardust">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
