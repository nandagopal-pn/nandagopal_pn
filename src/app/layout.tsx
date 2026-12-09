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
  title: "Nandagopal PN | Python Full Stack Developer",
  description:
    "Explore the portfolio of Nandagopal PN, a Python Full Stack Developer working with Python, Django, React, REST APIs, and modern web technologies.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${anonymousPro.variable} ${inter.variable} overflow-x-hidden`}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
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