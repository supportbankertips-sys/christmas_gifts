import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Christmas Gifts | Spin & Win",
  description: "Christmas Gifts rewards and promotional game platform."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
