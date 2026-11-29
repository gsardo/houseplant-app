import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "HousePlant",
  description: "Help for a greener home",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return (
    <html lang="en">
      <body>
        <Nav isSignedIn={!!session?.user} />
        <main id="page">{children}</main>
      </body>
    </html>
  );
}
