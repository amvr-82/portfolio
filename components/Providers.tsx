// پروایدرها: Redux، تنظیم Framer Motion برای احترام به «کاهش حرکت»، و همگام‌سازی تم با Zustand
"use client";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { MotionConfig } from "framer-motion";
import { makeStore, AppStore } from "@/store";
import { useUI } from "@/store/ui";

export default function Providers({ children }: { children: React.ReactNode }) {
  const store = useRef<AppStore>();
  if (!store.current) store.current = makeStore();
  // sync Zustand with the class set by the inline script
  useEffect(() => { useUI.setState({ theme: document.documentElement.classList.contains("dark") ? "dark" : "light" }); }, []);
  return (
    <Provider store={store.current}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Provider>
  );
}
