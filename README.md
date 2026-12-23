# Capy Studio — CappyBooMc Portfolio & Store

Website Portfolio, giới thiệu dịch vụ & công cụ ước lượng giá code plugin Minecraft theo yêu cầu cho **CappyBooMc** (**Capy Studio**).

## Tính năng chính

- **Hero Inventory & Tooltip tương tác:** Bộ sprite pixel-art Minecraft thủ công nền trong suốt (`crispEdges`) kết hợp 6 slot xem nhanh sản phẩm thật và thanh Hotbar 4 chỉ số.
- **Giới thiệu & Dịch vụ:** Hồ sơ kỹ thuật thực chiến (Paper 1.21+ / Folia / Geyser & Floodgate) và 5 dịch vụ dạng Bento Grid.
- **Sản phẩm & Bảng giá chính thức:** Bộ lọc Tabs (`Plugin Mod-Port` gồm 11 dự án với `NirvanaPaper` miễn phí và bảng giá chi tiết 69.000đ – 350.000đ; `Hệ sinh thái Cappy` gồm `CappyConverter`).
- **Bàn chế tạo ước lượng giá Multi-Select:** Lưới Crafting Table 3×3 sống cập nhật theo từng module đang chọn, tính tự động Core + Module + Độc quyền (+70%) / Source Code (+100%), kèm ghi chú tùy chọn và nút sao chép dán thẳng vào ticket Discord.
- **Chuyển động mượt mà:** Smooth scrolling (`Lenis`), cursor spotlight 2 tầng ánh đèn lồng, scroll-spy active indicator trên Navbar và scroll-reveal nhẹ nhàng.

## Công nghệ sử dụng

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lenis (smooth scrolling)
- Lucide React & bộ SVG pixel-art Minecraft thủ công (`src/components/MinecraftPixels.tsx`)

## Chạy cục bộ

```bash
npm install
npm run dev
```

Kiểm tra type và build production:

```bash
npm run typecheck
npm run build
```

## Liên hệ

- Discord Capy Studio: https://discord.gg/NwcQzxxPhp
- GitHub: https://github.com/cappyfromVietNam
