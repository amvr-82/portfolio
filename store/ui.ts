// Zustand: وضعیت رابط کاربری، یعنی تم (روشن/تاریک) و باز یا بسته بودن منوی موبایل
import { create } from "zustand";
export type Theme = "light" | "dark";
type UI = { theme: Theme; menuOpen: boolean; setTheme: (t: Theme) => void; toggleTheme: () => void; setMenu: (o: boolean) => void };
export const useUI = create<UI>((set, get) => ({
  theme: "light",
  menuOpen: false,
  setTheme: (theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("av-theme", theme); } catch {}
    set({ theme });
  },
  toggleTheme: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
  setMenu: (menuOpen) => set({ menuOpen }),
}));
