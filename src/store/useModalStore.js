import { create } from "zustand";

const useModalStore = create((set, get) => {
  const closeModal = () => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("no-scroll");
    }
    set({
      isOpen: false,
      modalData: { source: null, program: null, location: null, events: false, title: null },
      selectedProgram: null,
      selectedLocation: null,
    });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  };

  return {
    isOpen: false,
    modalData: {
      source: null,
      program: null,
      location: null,
      events: false,
      title: null,
    },
    selectedProgram: null,
    selectedLocation: null,
    setSelectedProgram: (program) => set({ selectedProgram: program, selectedLocation: null }),
    setSelectedLocation: (location) => set({ selectedLocation: location }),
    openModal: (data) => {
      const { modalData } = get();

      if (typeof document !== "undefined") {
        document.documentElement.classList.add("no-scroll");
        document.addEventListener("keydown", handleKeyDown);
      }

      const shouldReset = modalData.source !== data.source;

      set({
        isOpen: true,
        modalData: { ...data },
        selectedProgram: shouldReset ? null : get().selectedProgram,
        selectedLocation: shouldReset ? null : get().selectedLocation,
      });
    },
    closeModal: () => {
      if (typeof document !== "undefined") {
        document.removeEventListener("keydown", handleKeyDown);
      }
      closeModal();
    },
  };
});

export default useModalStore;
