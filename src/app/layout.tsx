"use client";

import "./globals.css";
import { Poppins } from "next/font/google";
import { Provider } from "react-redux";
import { store } from "@/store";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hoc/auth-provider";
import { AppLayout } from "@/components/common/layout/app-layout";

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
              position="top-center"
              toastOptions={{ duration: 3000 }}
            />
            <AppLayout>{children}</AppLayout>
          </AuthProvider>
        </Provider>
      </body>
    </html>
  );
}
