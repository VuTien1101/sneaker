import { Card, CardContent, Badge } from "@/components/ui";
import { CheckCircle, Shield, TrendingUp, Users } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    label: "Hàng Chính Hãng",
    description: "100% cam kết hàng chính hãng từ các brand lớn",
  },
  {
    icon: Users,
    label: "500K+ Khách Hàng",
    description: "Hơn nửa triệu khách hàng tin tưởng chúng tôi",
  },
  {
    icon: TrendingUp,
    label: "1.2M+ Đơn Hàng",
    description: "Hơn 1.2 triệu đơn hàng thành công mỗi năm",
  },
  {
    icon: CheckCircle,
    label: "Giao Hàng Nhanh",
    description: "Giao hàng trong 1-2 ngày, miễn phí từ 500K",
  },
];

export function Trust() {
  return (
    <section className="py-16 md:py-24 bg-matter border-y border-white/5">
      <div className="container-defi">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card key={idx} variant="flat" className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-bitcoin-orange/10 border border-bitcoin-orange/30 flex items-center justify-center">
                  <Icon size={20} className="text-bitcoin-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-mono font-semibold text-sm text-white">
                    {item.label}
                  </h4>
                  <p className="text-xs text-stardust mt-1">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
