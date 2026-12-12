import { useState } from "react";
import { Data } from "./Data";

export const ContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  return (
    <Data.Provider value={{ btnColor: "#00bbd4", loading, setLoading }}>
      {children}
    </Data.Provider>
  );
};
