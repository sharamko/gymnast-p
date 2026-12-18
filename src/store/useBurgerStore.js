import { create } from 'zustand';

const useBurgerStore = create((set) => ({
  isOpen: false,
  toggleBurger: () =>
    set((state) => {
      const newState = !state.isOpen;
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("no-scroll", newState);
      }
      return { isOpen: newState };
    }),
  closeBurger: () => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("no-scroll");
    }
    set({ isOpen: false });
  },
}));

export default useBurgerStore;
