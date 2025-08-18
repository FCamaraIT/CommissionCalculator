import React from "react";

function CommissionForm({ onCalculate, isDisabled }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    onCalculate({
      localSalesCount: Number(formData.get("localSalesCount")),
      foreignSalesCount: Number(formData.get("foreignSalesCount")),
      averageSaleAmount: Number(formData.get("averageSaleAmount")),
    });
  };

  return (
    <form className="VerticalStack" onSubmit={handleSubmit}>
      <div className="HorizontalStack">
        <label htmlFor="localSalesCount">Local Sales Count</label>
        <input
          id="localSalesCount"
          required
          name="localSalesCount"
          type="number"
          min="0"
          step="1"
          max={Number.MAX_SAFE_INTEGER}
        />
      </div>

      <div className="HorizontalStack">
        <label htmlFor="foreignSalesCount">Foreign Sales Count</label>
        <input
          id="foreignSalesCount"
          required
          name="foreignSalesCount"
          type="number"
          min="0"
          step="1"
          max={Number.MAX_SAFE_INTEGER}
        />
      </div>

      <div className="HorizontalStack">
        <label htmlFor="averageSaleAmount">Average Sale Amount</label>
        <input
          id="averageSaleAmount"
          required
          name="averageSaleAmount"
          type="number"
          min="0"
          step="any"
          max={Number.MAX_SAFE_INTEGER}
        />
      </div>

      <button type="submit" disabled={isDisabled}>
        Calculate
      </button>
    </form>
  );
}

export default CommissionForm;
