import { getErrorId } from '../../utils/utils';
import { REQUEST_FIELDS } from '../../constants/constants';
import styles from './ResultBlock.module.css';

function ResultBlock({ actionState }) {
  if (actionState.status === 'success') {
    return (
      <div>
        <h3>Results</h3>
        <p>
          Total FCamara commission:{' '}
          <span data-testid="FCamara-commission">
            {actionState.data.fCamaraCommissionAmount}
          </span>
        </p>
        <p>
          Total competitor commission:{' '}
          <span data-testid="competitor-commission">
            {actionState.data.competitorCommissionAmount}
          </span>
        </p>
      </div>
    );
  }

  if (actionState.status === 'invalid') {
    return (
      <div>
        <h3>Validation Errors</h3>
        {[
          {
            field: REQUEST_FIELDS.LOCAL_SALES_COUNT,
            message: 'Local sales count must be a valid non-negative integer'
          },
          {
            field: REQUEST_FIELDS.FOREIGN_SALES_COUNT,
            message: 'Foreign sales count must be a valid non-negative integer'
          },
          {
            field: REQUEST_FIELDS.AVERAGE_SALE_AMOUNT,
            message: 'Average sale amount must be a valid positive number'
          }
        ].map(
          ({ field, message }) =>
            actionState.validationErrors[field] && (
              <p
                key={field}
                id={getErrorId(field)}
                className={styles.errorMessage}
              >
                {message}
              </p>
            )
        )}
      </div>
    );
  }

  if (actionState.status === 'error') {
    return (
      <div>
        <p className={styles.errorMessage}>
          An error occurred while processing request
        </p>
      </div>
    );
  }

  // Don't render anything when status === 'idle'
  return null;
}

export default ResultBlock;

