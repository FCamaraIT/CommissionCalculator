import './App.css';
import { useCommissionCalculator } from './hooks/useCommissionCalculator';
import ErrorBoundary from './components/ErrorBoundary';
import CommissionForm from './components/CommissionForm';
import CommissionResults from './components/CommissionResults';

function App() {
  const {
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
  } = useCommissionCalculator();

  return (
    <ErrorBoundary>
      <div className="App">
        <header className="App-header">
          <h1>Commission Calculator</h1>
          <CommissionForm
            localSalesCount={localSalesCount}
            setLocalSalesCount={setLocalSalesCount}
            foreignSalesCount={foreignSalesCount}
            setForeignSalesCount={setForeignSalesCount}
            averageSaleAmount={averageSaleAmount}
            setAverageSaleAmount={setAverageSaleAmount}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </header>

        <CommissionResults results={results} error={error} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
