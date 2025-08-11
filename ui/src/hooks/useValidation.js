export const useValidation = () => {
  const validateForm = (localSalesCount, foreignSalesCount, averageSaleAmount) => {
    const localSales = parseInt(localSalesCount);
    const foreignSales = parseInt(foreignSalesCount);
    const avgSale = parseFloat(averageSaleAmount);

    if (!localSalesCount || !foreignSalesCount || !averageSaleAmount) {
      return 'All fields are required';
    }

    if (isNaN(localSales) || isNaN(foreignSales) || isNaN(avgSale)) {
      return 'Please enter valid numbers';
    }

    if (localSales < 0 || foreignSales < 0) {
      return 'Sales count cannot be negative';
    }

    if (avgSale <= 0) {
      return 'Average sale amount must be greater than zero';
    }

    return null;
  };

  return { validateForm };
};