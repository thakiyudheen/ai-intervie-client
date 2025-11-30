"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/hook";
import { getUser } from "@/store/actions/get-user";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();

  const router = useRouter();
  const pathname = usePathname();

  const { user } = useAppSelector((state) => state.user);
  const [hasFetched, setHasFetched] = useState(false);

  const publicRoutes = [
    "/",
    "/authentication/login",
    "/authentication/signup",
  ];

  useEffect(() => {
    const fetchUser = async () => {
      await dispatch(getUser());
      setHasFetched(true);
    };

    fetchUser();
  }, [dispatch]);

  useEffect(() => {
    const isPublic = publicRoutes.includes(pathname);

    // 1️⃣ Not logged in + visiting protected route → redirect to login
    if (hasFetched && !user.data && !isPublic) {
      router.replace("/authentication/login");
      return;
    }

    // 2️⃣ Logged in + visiting login/signup → redirect to home
    if (hasFetched && user.data && (pathname === "/authentication/login" || pathname === "/authentication/signup")) {
      router.replace("/");
      return;
    }

  }, [hasFetched, user, pathname, router]);

  if (!hasFetched || (user.isLoading && !user.data)) {
    return (
      <div className="flex gap-2 items-center text-lg p-[2rem]">
        <p className="text-sm">Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
};
