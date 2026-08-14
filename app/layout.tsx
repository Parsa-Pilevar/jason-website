import type { Metadata } from "next"
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google"
import Nav from "@/components/Nav"
import Sidebar from "@/components/Sidebar"
import { SanityLive } from "@/sanity/lib/live"
import "./globals.css"
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
})
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})
export const metadata: Metadata = {
  metadataBase: new URL("https://jasongrant-rowles.com"),
  title: "Jason Grant-Rowles",
  description:
    "Doctoral Researcher, NIHR Biomedical Research Centre: Maudsley, King's College London.",
  openGraph: {
    type: "website",
    siteName: "Jason Grant-Rowles",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink lg:h-screen lg:overflow-hidden">
        <Nav />
        <div className="flex flex-1 flex-col lg:flex-row lg:min-h-0">
          <Sidebar />
          <main className="flex flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">{children}</main>
        </div>
        <SanityLive />
      </body>
    </html>
  )
}
