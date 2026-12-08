// Redux Toolkit: وضعیت محتوا، یعنی کدام کارت پروژه فعال (هاور/فوکوس) است تا بقیه کم‌رنگ شوند
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";

// Redux = portfolio content state (focused project in the bento grid).
// Zustand (store/ui.ts) = UI state (theme, mobile menu).
const projects = createSlice({
  name: "projects",
  initialState: { activeId: null as string | null },
  reducers: { setActive: (s, a: PayloadAction<string | null>) => { s.activeId = a.payload; } },
});
export const { setActive } = projects.actions;
export const makeStore = () => configureStore({ reducer: { projects: projects.reducer } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export const useAppDispatch = () => useDispatch<AppStore["dispatch"]>();
export const useAppSelector = <T,>(fn: (s: RootState) => T) => useSelector(fn);
