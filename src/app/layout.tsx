"use client";

import "./globals.css";
import { Poppins } from "next/font/google";
import { Navbar } from "@/components/common/nav/navbar";
import { Provider } from "react-redux";
import { store } from "@/store";
import { AuthProvider } from "@/hoc/auth-provider";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins">
        <Provider store={store}>
          <AuthProvider>
            <Toaster
              position="bottom-right"
              toastOptions={{ duration: 3000 }}
            />
            <Navbar />
            {children}
          </AuthProvider>
        </Provider>
      </body>
    </html>
  );
}
