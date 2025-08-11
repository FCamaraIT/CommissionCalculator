const CommissionResults = ({ results, error }) => {
  if (!results && !error) {
    return null;
  }

  return (
    <div>
      <h3>Results</h3>
      {error && <p>Error: {error}</p>}
      {results && (
        <div>
          <p>Total FCamara commission: £{results.fCamaraCommissionAmount.toFixed(2)}</p>
          <p>Total Competitor commission: £{results.competitorCommissionAmount.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
};

export default CommissionResults;