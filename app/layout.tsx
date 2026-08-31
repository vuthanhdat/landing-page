import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Tuyển dụng Phúc An Group",
  description:
    "Landing page tuyển dụng mẫu cho Công ty Cổ phần Tập đoàn Phúc An, giới thiệu công ty, vị trí tuyển dụng, phúc lợi, FAQ và form liên hệ.",
  openGraph: {
    title: "Tuyển dụng Phúc An Group",
    description:
      "Cùng Phúc An Group xây dựng những dự án hạ tầng, M&E, HVAC, PCCC và điện chất lượng.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body>{children}</body>
    </html>
  );
}
