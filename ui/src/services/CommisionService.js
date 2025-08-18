const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const calculateCommision = async ({
  localSalesCount,
  foreignSalesCount,
  averageSaleAmount,
}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/Commision`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        localSalesCount,
        foreignSalesCount,
        averageSaleAmount,
      }),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const { fCamaraCommissionAmount, competitorCommissionAmount } =
      await response.json();

    return {
      fCamaraCommissionAmount,
      competitorCommissionAmount,
    };
  } catch (error) {
    throw error;
  }
};
