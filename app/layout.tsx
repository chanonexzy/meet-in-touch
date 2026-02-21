import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meet in Touch - ระบบจองห้องประชุม",
  description: "ระบบจองห้องประชุมสำหรับองค์กรอันดับ 1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
