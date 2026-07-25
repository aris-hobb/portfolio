import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTableStore = create(
    persist(
        (set) => ({
        pageSize: 10,
        setPageSize: (size) => set({ pageSize: size }), 
        }),
        {
        name: 'table-storage', // Key di localStorage
        }
    )
);