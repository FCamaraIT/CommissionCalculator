import { useActionState } from 'react';
import CommissionForm from '../CommissionForm/CommissionForm';
import ResultBlock from '../ResultBlock/ResultBlock';
import { calculateCommission } from '../../services/api';
import {
  getSalesCountValidationResult,
  getAverageSaleAmountValidationResult
} from '../../utils/utils';
import { REQUEST_FIELDS } from '../../constants/constants';

async function calculate(previousState, formData) {
  const localSalesCountValidationResult = getSalesCountValidationResult(
    formData.get(REQUEST_FIELDS.LOCAL_SALES_COUNT)
  );
  const foreignSalesCountValidationResult = getSalesCountValidationResult(
    formData.get(REQUEST_FIELDS.FOREIGN_SALES_COUNT)
  );
  const averageSaleAmountValidationResult =
    getAverageSaleAmountValidationResult(
      formData.get(REQUEST_FIELDS.AVERAGE_SALE_AMOUNT)
    );

  if (
    localSalesCountValidationResult.error ||
    foreignSalesCountValidationResult.error ||
    averageSaleAmountValidationResult.error
  ) {
    return {
      status: 'invalid',
      validationErrors: {
        [REQUEST_FIELDS.LOCAL_SALES_COUNT]:
          localSalesCountValidationResult.error,
        [REQUEST_FIELDS.FOREIGN_SALES_COUNT]:
          foreignSalesCountValidationResult.error,
        [REQUEST_FIELDS.AVERAGE_SALE_AMOUNT]:
          averageSaleAmountValidationResult.error
      }
    };
  }

  try {
    const data = await calculateCommission({
      [REQUEST_FIELDS.LOCAL_SALES_COUNT]: localSalesCountValidationResult.value,
      [REQUEST_FIELDS.FOREIGN_SALES_COUNT]:
        foreignSalesCountValidationResult.value,
      [REQUEST_FIELDS.AVERAGE_SALE_AMOUNT]:
        averageSaleAmountValidationResult.value
    });

    return {
      status: 'success',
      data
    };
  } catch (error) {
    console.error('Request error:', error);

    return {
      status: 'error'
    };
  }
}

function CommissionWidget() {
  const [actionState, action, isPending] = useActionState(calculate, {
    status: 'idle'
  });

  return (
    <div>
      <CommissionForm
        action={action}
        validationErrors={actionState.validationErrors}
        isSubmitDisabled={isPending}
      />

      {isPending ? (
        <div>
          <p>Loading...</p>
        </div>
      ) : (
        <ResultBlock actionState={actionState} />
      )}
    </div>
  );
}

export default CommissionWidget;
