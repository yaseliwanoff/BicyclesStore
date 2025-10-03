import type { Metadata } from "next";
import React from "react";
import Header from "@/app/components/header/header";
import Footer from "@/app/components/footer/footer";

import "./styles/globals.css"

export const metadata: Metadata = {
  title: "CruiseCycle — Bicycle shop for every taste",
  description: "Our store has a large variety of bicycles, we sell bicycles for riding on any obstacles with a one-month return guarantee!"
}

const Layout = ({ children }: Readonly<{ children: React.ReactNode }> ) => {
  return (
    <html lang="en" className="relative">
      <body className="antialiased bg-black text-white">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

export default Layout;
