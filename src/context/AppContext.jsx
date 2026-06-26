import { createContext } from "react";
import { doctors } from "../assets/assets_frontend/assets";

export const AppContext = createContext();
export const AppContectProvider = (props) => {
  const currecySymbol='$'
  const value = {
    doctors,currecySymbol
  };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

