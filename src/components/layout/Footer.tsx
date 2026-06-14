import { Button } from "@/components/ui";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-matter">
      <div className="container-defi py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg text-white">
              SNEAKER STORE
            </h3>
            <p className="text-stardust text-sm leading-relaxed">
              Cung cấp giày chính hãng từ các thương hiệu nổi tiếng thế giới.
              Chất lượng đảm bảo, giá cạnh tranh.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="font-mono font-semibold text-sm text-white uppercase">
              Sản Phẩm
            </h4>
            <nav className="space-y-2 flex flex-col">
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Giày Sneaker
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Giày Thể Thao
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Giày Casual
              </Link>
            </nav>
          </div>

          {/* Developers */}
          <div className="space-y-4">
            <h4 className="font-mono font-semibold text-sm text-white uppercase">
              Hỗ Trợ
            </h4>
            <nav className="space-y-2 flex flex-col">
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Liên Hệ
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Câu Hỏi Thường Gặp
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Hướng Dẫn
              </Link>
            </nav>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-mono font-semibold text-sm text-white uppercase">
              Công Ty
            </h4>
            <nav className="space-y-2 flex flex-col">
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Về Chúng Tôi
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Blog
              </Link>
              <Link
                href="#"
                className="text-stardust text-sm hover:text-bitcoin-orange transition-smooth"
              >
                Tuyển Dụng
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 md:pt-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stardust text-xs font-mono">
            © 2024 SNEAKER STORE. Nơi uy tín mua giày chính hãng.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-stardust hover:text-bitcoin-orange text-sm transition-smooth"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-stardust hover:text-bitcoin-orange text-sm transition-smooth"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
