import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Suspense } from "react";
import AnnouncementBar from "@/components/homepage/announcement-bar";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/components/homepage/theme-provider";
import { validateConfig } from "@/lib/config";

// Validate configuration at app initialization
validateConfig();

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// SEO metadata for Next.js App Router
export const metadata = {
  title: {
    default: "Remote Hands Alaska",
    template: "%s | Remote Hands App",
  },
  description:
    "Remote Hands Alaska — dispatching skilled local technicians across rural Alaska. Immediate boots-on-the-ground support for your critical infrastructure.",
  metadataBase: new URL("https://remotehandsak.com"),
  keywords: [
    "Remote Hands Alaska",
    "Alaska IT support",
    "technician dispatch",
    "rural field services",
    "on-site support",
    "infrastructure monitoring",
    "IoT deployment",
  ],
  authors: [{ name: "Remote Hands Alaska", url: "https://remotehandsak.com" }],
  creator: "Remote Hands Alaska",
  publisher: "Remote Hands Alaska",
  openGraph: {
    title: "Remote Hands Alaska",
    description:
      "Your boots on the ground. Dispatching skilled technicians across rural Alaska for reliable technical support.",
    url: "https://remotehandsak.com",
    siteName: "Remote Hands Alaska",
    images: [
      {
        url: "https://remotehandsak.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Remote Hands Alaska",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Remote Hands Alaska",
    description:
      "Your boots on the ground. Dispatching skilled local technicians across Alaska.",
    creator: "@RemoteHandsAK",
    images: ["https://remotehandsak.com/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-background antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {/* Announcement bar for global notices */}
          <AnnouncementBar />

          {/* Sticky navbar */}
          <Suspense
            fallback={
              <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container h-16" />
              </div>
            }
          >
            <Navbar />
          </Suspense>

          {/* Main content */}
          <main id="main-content" className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <Footer />

          {/* Toast notifications */}
          <Toaster />

          {/* Vercel Analytics */}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}




// import Footer from "@/components/Footer";
// import Navbar from "@/components/Navbar";
// import { Toaster } from "@/components/ui/toaster";
// import "./globals.css";
// import { Suspense } from "react";
// import AnnouncementBar from "@/components/homepage/announcement-bar"
// import { Analytics } from "@vercel/analytics/react";
// import { ThemeProvider } from "@/components/homepage/theme-provider"
// import { validateConfig } from "@/lib/config";

// // Validate configuration at app initialization
// validateConfig();

// export const viewport = {
//   width: 'device-width',
//   initialScale: 1,
//   maximumScale: 1,
// };

// export const metadata = {
//   title: "Remote Hands | App",
//   description: "Your boots on the ground.",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className="min-h-screen flex flex-col bg-background">
//         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
//           <AnnouncementBar />
//           {/* Remove the section wrapper as it's interfering with sticky positioning */}
//           <Suspense
//             fallback={
//               <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
//                 <div className="container h-16" />
//               </div>
//             }
//           >
//             <Navbar />
//           </Suspense>
//           <main className="flex-1">
//             {children}
//           </main>
//           <Footer />
//           <Toaster />
//           <Analytics />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
