import { useState } from "react";
import { calculateCommision } from "../services/CommisionService";

export const useCommisionCalculator = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const calculate = async ({
    localSalesCount,
    foreignSalesCount,
    averageSaleAmount,
  }) => {
    if (isLoading) {
      return;
    }

    setIsLoading(true);
    setResults(null);
    setError(null);

    try {
      const results = await calculateCommision({
        localSalesCount,
        foreignSalesCount,
        averageSaleAmount,
      });

      setResults(results);
    } catch (err) {
      setResults(null);
      setError("Failed to calculate commission. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return { results, error, isLoading, calculate };
};
