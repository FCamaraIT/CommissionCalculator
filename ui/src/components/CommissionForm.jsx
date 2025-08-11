
const CommissionForm = ({ 
  localSalesCount, 
  setLocalSalesCount, 
  foreignSalesCount, 
  setForeignSalesCount, 
  averageSaleAmount, 
  setAverageSaleAmount, 
  onSubmit, 
  loading 
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="localSalesCount">Local Sales Count</label>  
        <input 
          type="number"
          id="localSalesCount"
          value={localSalesCount}
          onChange={(e) => setLocalSalesCount(e.target.value)}
          required
        />
      </div>
      <br />

      <div>
        <label htmlFor="foreignSalesCount">Foreign Sales Count</label>  
        <input 
          type="number"
          id="foreignSalesCount"
          value={foreignSalesCount}
          onChange={(e) => setForeignSalesCount(e.target.value)}
          required
        />
      </div>
      <br />
      
      <div>
        <label htmlFor="averageSaleAmount">Average Sale Amount</label>  
        <input 
          type="number"
          step="0.01"
          id="averageSaleAmount"
          value={averageSaleAmount}
          onChange={(e) => setAverageSaleAmount(e.target.value)}
          required
        />
      </div>
      <br />

      <button type="submit" disabled={loading}>
        {loading ? 'Calculating...' : 'Calculate'}
      </button>
    </form>
  );
};

export default CommissionForm;