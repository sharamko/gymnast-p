import { create } from 'zustand';

const useModalStore = create((set) => ({
  isOpen: false,
  videoUrl: '',
  openModal: (url) => {
    document.documentElement.classList.add('no-scroll'); 
    set({ isOpen: true, videoUrl: url });
  },
  closeModal: () => {
    document.documentElement.classList.remove('no-scroll');
    set({ isOpen: false, videoUrl: '' });
  },
}));

export default useModalStore;
