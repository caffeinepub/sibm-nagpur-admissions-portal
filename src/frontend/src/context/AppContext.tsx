import { createContext, useContext, useState } from "react";

interface AppContextType {
  applicationNumber: string;
  setApplicationNumber: (val: string) => void;
}

const AppContext = createContext<AppContextType>({
  applicationNumber: "",
  setApplicationNumber: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [applicationNumber, setApplicationNumber] = useState("");
  return (
    <AppContext.Provider value={{ applicationNumber, setApplicationNumber }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
