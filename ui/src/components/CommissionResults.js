import React from "react";
import formatGBP from "../utils/formatGBP";

function CommissionResults({ fcamaraCommission, competitorCommission }) {
  return (
    <div>
      <p>Total FCamara commission: {formatGBP(fcamaraCommission)}</p>
      <p>Total Competitor commission: {formatGBP(competitorCommission)}</p>
    </div>
  );
}

export default CommissionResults;
