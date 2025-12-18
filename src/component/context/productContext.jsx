import { createContext, useContext, useState } from "react";

const ProductContext = createContext({});

export default function ProductPorvider({ children }) {
  const [Allproducts, setAllproducts] = useState(null);
  const [selectedporduct, setselectedporduct] = useState(null);

  return (
    <ProductContext.Provider
      value={{
        Allproducts,
        setAllproducts,
        selectedporduct,
        setselectedporduct,
      }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!ProductContext) {
    throw new Error("useProduct must be used within a ProductPorvider");
  }
  return context;
};
