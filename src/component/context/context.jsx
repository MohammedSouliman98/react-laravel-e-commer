import { createContext, useState } from "react";

export const User = createContext({});
export default function userProvider({ children }) {
  const [auth, setauth] = useState({});

  return <User.Provider value={{ auth, setauth }}>{children}</User.Provider>;
}
