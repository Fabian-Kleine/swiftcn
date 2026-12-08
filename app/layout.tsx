import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "swiftcn: SwiftUI-style components for shadcn/ui",
  description:
    "A shadcn/ui registry of Base UI components that look and feel like SwiftUI on macOS 26: Liquid Glass buttons, native menus, sheets, switches and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
