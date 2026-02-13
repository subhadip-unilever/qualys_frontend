import { create } from "zustand";

const useStore = create((set) => ({
  activeTab: "reports",
  setActiveTab: (payload) => set((state) => ({ ...state, activeTab: payload })),
  activeReportTab: "patches",
  setActiveReportTab: (payload) =>
    set((state) => ({ ...state, activeReportTab: payload })),
}));

export default useStore;
