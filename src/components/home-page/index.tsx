"use client";
import { FadeInUp } from "../common/motion/fade-up";
import { HeroSection } from "./hero-section";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  return (
    <div>
      <FadeInUp>
        <HeroSection onStart={() => router.push("/sessions")} />
      </FadeInUp>
    </div>
  );
}
