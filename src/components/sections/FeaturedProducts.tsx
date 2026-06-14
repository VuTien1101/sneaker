"use client";

import { Card, CardContent } from "@/components/ui";
import { ShoppingCart, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Nike Air Max 90",
    price: "2,490K",
    image: "👟",
    rating: 4.9,
    reviews: 324,
    badge: "New",
  },
  {
    id: 2,
    name: "Adidas Ultraboost 23",
    price: "2,890K",
    image: "👟",
    rating: 4.8,
    reviews: 456,
    badge: "Hot",
  },
  {
    id: 3,
    name: "Jordan 1 Retro High",
    price: "3,490K",
    image: "👟",
    rating: 4.95,
    reviews: 678,
    badge: "Limited",
  },
  {
    id: 4,
    name: "Converse Chuck Taylor",
    price: "1,290K",
    image: "👟",
    rating: 4.7,
    reviews: 234,
    badge: "Popular",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-24 md:py-32 bg-matter">
      <div className="container-defi">
        {/* Header */}
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight">
            Sản Phẩm <span className="gradient-text">Nổi Bật</span>
          </h2>
          <p className="text-lg text-stardust">
            Những đôi giày bán chạy nhất và được yêu thích nhất từ khách hàng.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              variant="default"
              className="flex flex-col overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative h-48 bg-black/40 flex items-center justify-center overflow-hidden">
                <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
                {product.badge && (
                  <div className="absolute top-3 right-3 bg-bitcoin-orange/90 text-white text-xs font-mono font-bold px-2 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <CardContent className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-semibold text-sm mt-4 mb-2 text-white">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < Math.floor(product.rating)
                              ? "fill-bitcoin-gold text-bitcoin-gold"
                              : "text-white/20"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-xs text-stardust">
                      ({product.reviews})
                    </span>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="space-y-3">
                  <div className="font-mono font-bold text-lg text-bitcoin-orange">
                    {product.price}
                  </div>
                  <button className="w-full bg-gradient-bitcoin text-white text-sm font-mono font-semibold py-2 rounded-full hover:shadow-glow-orange-lg transition-all duration-300 flex items-center justify-center gap-2">
                    <ShoppingCart size={14} />
                    Thêm Vào Giỏ
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
