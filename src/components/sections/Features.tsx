import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui";
import { Zap, Lock, Layers, Globe, TrendingUp, Shield } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Thiết Kế Tối Tân",
    description:
      "Mỗi đôi giày được thiết kế bởi các nhà thiết kế hàng đầu thế giới với công nghệ 3D mới nhất.",
  },
  {
    icon: Lock,
    title: "Chất Lượng Cao",
    description:
      "Chỉ sử dụng vật liệu cao cấp được kiểm định quốc tế. Độ bền vượt trội trong mọi điều kiện.",
  },
  {
    icon: Layers,
    title: "Thoải Mái Vượt Trội",
    description:
      "Công nghệ cushioning tiên tiến giúp chân luôn thoải mái suốt cả ngày.",
  },
  {
    icon: Globe,
    title: "Phong Cách Đa Dạng",
    description:
      "Từ sneaker, giày chạy, đến giày casual - chúng tôi có tất cả các phong cách bạn cần.",
  },
  {
    icon: TrendingUp,
    title: "Xu Hướng Toàn Cầu",
    description:
      "Cập nhật các bộ sưu tập từ các thương hiệu hàng đầu như Nike, Adidas, Converse, Jordan.",
  },
  {
    icon: Shield,
    title: "Bảo Đảm Chất Lượng",
    description:
      "Chứng thực 100% hàng chính hãng. Bảo hành 1 năm, đổi trả trong 30 ngày không câu hỏi.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32 bg-void">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Tại Sao Chọn <span className="gradient-text">SNEAKER STORE</span>
          </h2>
          <p className="text-lg text-stardust">
            Cung cấp giày chính hãng, chất lượng cao từ các thương hiệu nổi
            tiếng thế giới.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                variant="default"
                className="group overflow-hidden relative"
              >
                {/* Background Icon Watermark */}
                <Icon
                  size={120}
                  className="absolute -right-6 -bottom-6 text-bitcoin-orange/10 opacity-20 group-hover:opacity-100 transition-opacity duration-500"
                />

                <CardHeader>
                  <div className="inline-flex w-12 h-12 bg-bitcoin-orange/20 border border-bitcoin-orange/50 rounded-lg items-center justify-center group-hover:shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-shadow mb-4">
                    <Icon size={24} className="text-bitcoin-orange" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
