import { create } from "zustand";

export const domain = "http://localhost:1337/";

export const useUIStore = create((set) => ({
  isModalOpen: false,
  openModal: () => set({ isModalOpen: true }),
  closeModal: () => set({ isModalOpen: false }),

  slide: 0,
  nextSlide: (max) => set((s) => ({ slide: (s.slide + 1) % max })),
  prevSlide: (max) =>
    set((s) => ({ slide: s.slide === 0 ? max - 1 : s.slide - 1 })),
}));
