import type { Metadata } from "next";
import { Toaster } from "sonner";
import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Hipermaxi SCM", template: "%s | Hipermaxi SCM" },
  description: "Centro operativo de cadena de suministro Hipermaxi"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-BO">
      <body>
        <QueryProvider>{children}</QueryProvider>
        <Toaster richColors position="bottom-right" closeButton />
      </body>
    </html>
  );
}
