"use client";

import "./globals.css";
import { Poppins } from "next/font/google";
import { Provider } from "react-redux";
import { store } from "@/store";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hoc/auth-provider";
import { AppLayout } from "@/components/common/layout/app-layout";
import { SnackbarProvider } from "@/components/common/app-snackbar";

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
          <SnackbarProvider position="bottom-right">
            <AuthProvider>
              <Toaster
                position="top-center"
                toastOptions={{ duration: 3000 }}
              />
              <AppLayout>{children}</AppLayout>
            </AuthProvider>
          </SnackbarProvider>
        </Provider>
      </body>
    </html>
  );
}
