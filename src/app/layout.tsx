import type { Metadata } from "next";
import "./globals.css";
import { Anonymous_Pro, Inter, Poppins } from "next/font/google";
import { Slide, ToastContainer } from "react-toastify";
import { Analytics } from "@vercel/analytics/next"
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "@/components/context/theme-context";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
  display: "swap",
});

const anonymousPro = Anonymous_Pro({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-anonymous-pro",
  display: "swap",
});



export const metadata: Metadata = {

  metadataBase: new URL("https://nandagopalpn.vercel.app"),
  title: {
    default: "Nandagopal PN | Python Full Stack Developer",
    template: "%s | Nandagopal PN",
  },
  description:
    "Nandagopal PN is a Python Full Stack Developer building web applications with Python, Django, React, REST APIs, and modern web technologies.",
  applicationName: "Nandagopal PN Portfolio",
  keywords: [
    "Nandagopal PN",
    "Python Developer",
    "Python Full Stack Developer",
    "Django Developer",
    "React Developer",
    "Full Stack Developer",
    "Web Developer Kerala",
  ],
  authors: [{ name: "Nandagopal PN" }],
  creator: "Nandagopal PN",

  openGraph: {
    type: "website",
    title: "Nandagopal PN | Python Full Stack Developer",
    description:
      "Explore projects and work by Nandagopal PN, building web applications with Python, Django, React, and modern technologies.",
    siteName: "Nandagopal PN Portfolio",
    locale: "en_IN",
    images: [
      {
        url: "/PORTFOLIO.png",
        width: 1200,
        height: 630,
        alt: "Nandagopal PN - Python Full Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nandagopal PN | Python Full Stack Developer",
    description:
      "Explore projects and work by Nandagopal PN, building web applications with Python, Django, and React.",
    images: ["/PORTFOLIO.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${anonymousPro.variable} ${inter.variable} overflow-x-hidden`}>
      
      <body className="antialiased bg-secondary font-primary text-white overflow-x-hidden transition-colors duration-300">
        <ThemeProvider>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Slide}
          toastStyle={{ fontFamily: 'var(--font-primary)' }}
        />
        {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}