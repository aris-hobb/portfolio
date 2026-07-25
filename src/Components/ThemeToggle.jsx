import React from "react";
import { useThemeStore } from "@/Stores/UseThemeStores";
import { Button } from "@/components/ui/button";

function ThemeToggle() {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <div className="
            block w-7px">
                this is theme toggle
        </div>
    );
}