import { createContext, useContext, useMemo, useState } from "react";

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [compareProducts, setCompareProducts] = useState([]);

  function addToCompare(product) {
    setCompareProducts((currentProducts) => {
      const alreadySelected = currentProducts.some(
        (currentProduct) => currentProduct.id === product.id,
      );

      if (alreadySelected) {
        return currentProducts;
      }

      if (currentProducts.length >= 2) {
        return [currentProducts[1], product];
      }

      return [...currentProducts, product];
    });
  }

  function removeFromCompare(productId) {
    setCompareProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== productId),
    );
  }

  function clearComparison() {
    setCompareProducts([]);
  }

  function isSelected(productId) {
    return compareProducts.some((product) => product.id === productId);
  }

  const value = useMemo(
    () => ({
      compareProducts,
      addToCompare,
      removeFromCompare,
      clearComparison,
      isSelected,
    }),
    [compareProducts],
  );

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error("useCompare must be used inside CompareProvider.");
  }

  return context;
}