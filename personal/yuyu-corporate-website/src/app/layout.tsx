import type { Metadata } from "next";
import "./globals.css";
import { Layout } from "@/components/sections";

export const metadata: Metadata = {
  title: "株式会社UU - AIを駆使したリサーチ業務で中小企業の成長を加速",
  description: "0→1、1→10フェーズ専門の実行支援型グロースコンサルタントが、データドリブンなリサーチでビジネス成長を実現します。",
  keywords: "AI, リサーチ, コンサルティング, 中小企業, データ分析, 成長支援",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="h-full antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
