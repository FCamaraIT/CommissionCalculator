import { useState } from 'react';
import { calculateCommission } from '../services/commissionService';
import { useValidation } from './useValidation';

export const useCommissionCalculator = () => {
  const [localSalesCount, setLocalSalesCount] = useState('');
  const [foreignSalesCount, setForeignSalesCount] = useState('');
  const [averageSaleAmount, setAverageSaleAmount] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { validateForm } = useValidation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm(localSalesCount, foreignSalesCount, averageSaleAmount);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const data = await calculateCommission({
        localSalesCount,
        foreignSalesCount,
        averageSaleAmount
      });
      setResults(data);
    } catch (err) {
      setError(err.message);
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    localSalesCount,
    setLocalSalesCount,
    foreignSalesCount,
    setForeignSalesCount,
    averageSaleAmount,
    setAverageSaleAmount,
    results,
    loading,
    error,
    handleSubmit
  };
};