import React from "react";
import CommissionForm from "./CommissionForm";
import CommissionResults from "./CommissionResults";
import { useCommisionCalculator } from "../hooks/useCommisionCalculator";

function CommisionCalculator() {
  const { results, error, isLoading, calculate } = useCommisionCalculator();

  return (
    <main className="VerticalStack">
      <header>
        <h1>FCamara Commission Calculator</h1>
      </header>
      {error && (
        <section className="Error">
          <p>{error}</p>
        </section>
      )}
      <section>
        <CommissionForm isDisabled={isLoading} onCalculate={calculate} />
      </section>
      {results && (
        <section>
          <h2>Results</h2>
          <CommissionResults
            fcamaraCommission={results.fCamaraCommissionAmount}
            competitorCommission={results.competitorCommissionAmount}
          />
        </section>
      )}
    </main>
  );
}

export default CommisionCalculator;
