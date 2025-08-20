import { useState } from 'react';
import './App.css';

function App() {
  const [localSalesCount, setLocalSalesCount] = useState('');
  const [foreignSalesCount, setForeignSalesCount] = useState('');
  const [averageSaleAmount, setAverageSaleAmount] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const requestData = {
        localSalesCount: parseInt(localSalesCount) || 0,
        foreignSalesCount: parseInt(foreignSalesCount) || 0,
        averageSaleAmount: parseFloat(averageSaleAmount) || 0
      };

      const response = await fetch('https://localhost:7004/Commision/Calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error('Failed to calculate commission');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>FCamara Commission Calculator</h1>
        <form onSubmit={calculate}>
          <label htmlFor="localSalesCount">Local Sales Count</label>  
          <input 
            id="localSalesCount"
            type="number" 
            min="0"
            value={localSalesCount}
            onChange={(e) => setLocalSalesCount(e.target.value)}
            required 
          /><br />

          <label htmlFor="foreignSalesCount">Foreign Sales Count</label>  
          <input 
            id="foreignSalesCount"
            type="number" 
            min="0"
            value={foreignSalesCount}
            onChange={(e) => setForeignSalesCount(e.target.value)}
            required 
          /><br />
          
          <label htmlFor="averageSaleAmount">Average Sale Amount (£)</label>  
          <input 
            id="averageSaleAmount"
            type="number" 
            min="0"
            step="0.01"
            value={averageSaleAmount}
            onChange={(e) => setAverageSaleAmount(e.target.value)}
            required 
          /><br />

          <button type="submit" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate'}
          </button>
        </form>
      </header>

      <div>
        <h3>Results</h3>
        {error && <p style={{color: 'red'}}>Error: {error}</p>}
        {results && (
          <div>
            <p>Total FCamara commission: £{results.fcamaraCommissionAmount.toFixed(2)}</p>
            <p>Total Competitor commission: £{results.competitorCommissionAmount.toFixed(2)}</p>
            <p style={{color: 'green', fontWeight: 'bold'}}>
              FCamara pays £{(results.fcamaraCommissionAmount - results.competitorCommissionAmount).toFixed(2)} more!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
