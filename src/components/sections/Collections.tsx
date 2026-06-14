import { Card, CardContent } from "@/components/ui";

const collections = [
  {
    name: "Nike Collection",
    count: "1,200+ sản phẩm",
    icon: "👟",
    color: "from-orange-500 to-red-600",
  },
  {
    name: "Adidas Collection",
    count: "980+ sản phẩm",
    icon: "👟",
    color: "from-blue-500 to-blue-700",
  },
  {
    name: "Jordan Collection",
    count: "456+ sản phẩm",
    icon: "👟",
    color: "from-red-500 to-red-700",
  },
  {
    name: "Converse Collection",
    count: "340+ sản phẩm",
    icon: "👟",
    color: "from-cyan-500 to-blue-500",
  },
];

export function Collections() {
  return (
    <section className="py-24 md:py-32 bg-matter">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Các <span className="gradient-text">Thương Hiệu</span> Nổi Tiếng
          </h2>
          <p className="text-lg text-stardust">
            Khám phá bộ sưu tập từ các brand hàng đầu thế giới.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection, idx) => (
            <Card
              key={idx}
              variant="default"
              className="relative overflow-hidden group cursor-pointer"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
              />

              <CardContent className="relative z-10 h-full flex flex-col items-center justify-center py-12 text-center">
                <div className="text-6xl mb-4">{collection.icon}</div>
                <h3 className="font-heading font-semibold text-lg text-white mb-2">
                  {collection.name}
                </h3>
                <p className="text-sm text-stardust">{collection.count}</p>
              </CardContent>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bitcoin-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-mono font-bold text-white text-sm">
                  Xem Ngay →
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
