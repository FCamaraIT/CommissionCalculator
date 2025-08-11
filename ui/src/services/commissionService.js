import { API_ENDPOINTS, ERROR_MESSAGES } from '../constants/commission';

const API_URL = process.env.REACT_APP_API_URL;

export const calculateCommission = async (data) => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.COMMISSION}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        localSalesCount: parseInt(data.localSalesCount),
        foreignSalesCount: parseInt(data.foreignSalesCount),
        averageSaleAmount: parseFloat(data.averageSaleAmount)
      })
    });

    if (!response.ok) {
      throw new Error(ERROR_MESSAGES.CALCULATION_FAILED);
    }

    const result = await response.json();
    
    if (!result || typeof result.fCamaraCommissionAmount === 'undefined') {
      throw new Error(ERROR_MESSAGES.INVALID_RESPONSE);
    }

    return result;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
    throw error;
  }
};