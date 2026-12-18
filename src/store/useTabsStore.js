import { create } from 'zustand';

const useTabsStore = create((set) => ({
  activeTab: 0,
  setActiveTab: (index) => set({ activeTab: index }),
}));

export default useTabsStore;
