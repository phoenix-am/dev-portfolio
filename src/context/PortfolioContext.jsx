import React, { createContext, useContext, useEffect, useState } from "react";
import { portfolioService } from "../utils/api";

const PortfolioContext = createContext(null);

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(null);

  useEffect(() => {
    portfolioService
      .getPublic()
      .then((res) => {
        if (res.data?.data) {
          setPortfolioData(res.data.data);
        }
      })
      .catch((err) => {
        console.error("Failed to load dynamic portfolio config:", err);
      });
  }, []);

  return (
    <PortfolioContext.Provider value={portfolioData}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioContext);

export const useHasExperience = () => usePortfolioData()?.experiences?.length > 0;
