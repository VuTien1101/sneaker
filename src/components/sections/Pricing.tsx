import {
  Button,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Classic",
    price: "50K-150K",
    description: "Giày cơ bản, chất lượng tốt",
    features: [
      "Các thương hiệu phổ biến",
      "Nhiều màu sắc lựa chọn",
      "Bảo hành 6 tháng",
      "Giao hàng miễn phí từ 200K",
      "Hỗ trợ qua email",
    ],
    cta: "Mua Ngay",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "150K-500K",
    description: "Giày cao cấp, thiết kế độc quyền",
    features: [
      "Tất cả trong Classic",
      "Thiết kế limited edition",
      "Bảo hành 1 năm",
      "Giao hàng nhanh (1 ngày)",
      "Hỗ trợ ưu tiên 24/7",
      "Hoàn trả miễn phí 30 ngày",
      "Tư vấn chọn size miễn phí",
    ],
    cta: "Chọn Premium",
    highlighted: true,
    badge: "Bán Chạy Nhất",
  },
  {
    name: "Exclusive",
    price: "500K+",
    description: "Giày signed, rare, collaborations",
    features: [
      "Tất cả trong Premium",
      "Giới hạn bản, rare releases",
      "Bảo hành 2 năm",
      "Giao hàng siêu tốc (2-4 giờ)",
      "Dedicated stylist",
      "VIP lounge access",
      "Early access bộ sưu tập mới",
    ],
    cta: "Liên Hệ Sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-void">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Bộ Sưu Tập Giày <span className="gradient-text">Đa Dạng</span>
          </h2>
          <p className="text-lg text-stardust">
            Chọn bộ sưu tập phù hợp với sở thích của bạn. Tất cả đều là hàng
            chính hãng.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`relative transition-transform duration-300 ${
                tier.highlighted ? "md:scale-105" : ""
              }`}
            >
              {/* Highlighted tier glow background */}
              {tier.highlighted && (
                <div className="absolute inset-0 bg-gradient-bitcoin rounded-2xl opacity-10 blur-xl -z-10" />
              )}

              <Card
                variant={tier.highlighted ? "elevated" : "default"}
                className={`h-full flex flex-col ${
                  tier.highlighted
                    ? "border-bitcoin-orange/50 shadow-[0_0_40px_-10px_rgba(247,147,26,0.15)]"
                    : "md:opacity-80"
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <CardTitle>{tier.name}</CardTitle>
                    {tier.badge && (
                      <Badge variant="gold" size="sm">
                        {tier.badge}
                      </Badge>
                    )}
                  </div>
                  <CardDescription>{tier.description}</CardDescription>

                  {/* Price */}
                  <div className="pt-4">
                    <div className="font-heading font-bold text-4xl text-white">
                      {tier.price}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  {/* Features List */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3">
                        <Check
                          size={18}
                          className="text-bitcoin-gold flex-shrink-0 mt-0.5"
                        />
                        <span className="text-sm text-white">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    variant={tier.highlighted ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center text-stardust text-sm">
          <p>
            Tất cả các sản phẩm đều được bảo hành chính hãng.{" "}
            <a href="#" className="text-bitcoin-orange hover:underline">
              Xem chính sách đổi trả
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
