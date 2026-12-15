"use client";

import { usePathname } from "next/navigation";
import { createContext } from "react";

export const Context = createContext();

export default function Provider({ children }) {
  const path = usePathname();
  const decodedpath = decodeURIComponent(path);

  return (
    <Context.Provider value={{ path, decodedpath }}>
      {children}
    </Context.Provider>
  );
}
