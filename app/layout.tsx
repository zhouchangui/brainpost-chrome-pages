import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;

  return {
    title: "BrainPost.me Capture — Chrome Extension",
    description: "Capture web content and deliver organized notes to your local Obsidian Vault.",
    openGraph: {
      title: "BrainPost.me Capture — Chrome Extension",
      description: "Capture web content and deliver organized notes to your local Obsidian Vault.",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: "BrainPost.me Capture — Chrome Extension",
      description: "Capture web content and deliver organized notes to your local Obsidian Vault.",
      images: [image],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${mono.variable}`}>{children}</body></html>;
}
