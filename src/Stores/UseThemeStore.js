import { create } from "zustand";
import { persist } from "zustand/middleware";

const UseThemeStore = create(
    persist((set) => ({
        theme: "light", 

        toggleTheme: () =>
            set((state) => {
            const nextTheme = state.theme === "light" ? "dark" : "light";
            
            if (nextTheme === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }

            return { theme: nextTheme };
            }),
            
        initTheme: () => {
            const currentTheme = UseThemeStore.getState().theme;
            if (currentTheme === "dark") {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        }
        }), {
        name: "theme-storage", 
        }
    )
);

export default UseThemeStore;