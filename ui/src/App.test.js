import { render, screen } from '@testing-library/react';
import App from './App';

test('renders commission calculator form', () => {
  render(<App />);
  
  const calculateButton = screen.getByRole('button', { name: /calculate/i });
  expect(calculateButton).toBeInTheDocument();

  const localSalesInput = screen.getByLabelText(/local sales count/i);
  expect(localSalesInput).toBeInTheDocument();

  const foreignSalesInput = screen.getByLabelText(/foreign sales count/i);
  expect(foreignSalesInput).toBeInTheDocument();

  const averageSaleInput = screen.getByLabelText(/average sale amount/i);
  expect(averageSaleInput).toBeInTheDocument();
});
