
import "./globals.css";


import type { Metadata } from "next"


export const metadata:Metadata = {
  title: 'VISTA',
  description:'다양한 작가들의 사진전을 한곳에서 관람하세요.',
  // openGraph
}


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko-KR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
