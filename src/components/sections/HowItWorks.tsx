import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui";
import { CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Duyệt Bộ Sưu Tập",
    description:
      "Khám phá hàng ngàn đôi giày từ các thương hiệu nổi tiếng. Lọc theo size, màu sắc, thương hiệu.",
  },
  {
    number: "02",
    title: "Thêm Vào Giỏ",
    description:
      "Chọn size phù hợp, thêm vào giỏ hàng. Tiếp tục mua sắm hoặc tiến tới thanh toán.",
  },
  {
    number: "03",
    title: "Thanh Toán An Toàn",
    description:
      "Hỗ trợ nhiều phương thức thanh toán. Mã hóa SSL, bảo vệ thông tin cá nhân tối đa.",
  },
  {
    number: "04",
    title: "Nhận Hàng",
    description:
      "Giao hàng nhanh trong 1-2 ngày. Free shipping cho đơn hàng trên 500K. Track đơn hàng real-time.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-matter">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Quy Trình Mua <span className="gradient-text">Đơn Giản</span>
          </h2>
          <p className="text-lg text-stardust">
            Chỉ 4 bước đơn giản để có được đôi giày yêu thích. Nhanh chóng và
            tiện lợi.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line (desktop only) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2">
            <div className="h-full bg-gradient-to-b from-bitcoin-orange via-bitcoin-burned to-transparent" />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`flex gap-8 ${idx % 2 === 1 ? "lg:translate-y-32" : ""}`}
              >
                {/* Node circle */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-bitcoin rounded-full flex items-center justify-center border-4 border-void shadow-glow-orange">
                      <span className="font-mono font-bold text-lg text-white">
                        {step.number}
                      </span>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-20 left-1/2 -translate-x-1/2 w-1 h-32 bg-gradient-to-b from-bitcoin-orange/50 to-transparent" />
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex-1 pt-2">
                  <Card
                    variant="default"
                    className="relative overflow-hidden border-t-2 border-l-2 border-t-bitcoin-orange border-l-bitcoin-orange"
                  >
                    {/* Decorative corner accents */}
                    <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-b-2 border-bitcoin-orange/30" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-bitcoin-orange/30" />

                    <CardHeader>
                      <CardTitle className="text-xl">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {step.description}
                      </CardDescription>

                      {/* Check icon - subtle indicator */}
                      <div className="flex items-center gap-2 mt-4">
                        <CheckCircle size={16} className="text-bitcoin-gold" />
                        <span className="text-xs font-mono text-bitcoin-gold">
                          Verified Step
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
