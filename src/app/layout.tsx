import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Games Wishlist",
  description: "A wishlist of video games I want to play",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const style = {
    background: '#eeeeee', 
    margin: 0, 
    padding: 0
  }

  return (
    <html lang="en" style={style}>
      <body style={style}>
        {children}
      </body>
    </html>
  );
}
