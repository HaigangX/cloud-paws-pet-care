import "./globals.css";

export const metadata = {
  title: "云朵爪爪宠物洗护店",
  description: "透明洗护区、独立烘干间和一宠一消毒流程的宠物洗护美容门店。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
