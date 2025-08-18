import { useState } from 'react';
import {
  isSalesCountValid,
  isAverageSaleAmountValid,
  getErrorId
} from '../../utils/utils';
import { REQUEST_FIELDS } from '../../constants/constants';
import styles from './CommissionForm.module.css';

function CommissionForm({
  action,
  validationErrors = {},
  isSubmitDisabled = false
}) {
  const [formValues, setFormValues] = useState({
    [REQUEST_FIELDS.LOCAL_SALES_COUNT]: '',
    [REQUEST_FIELDS.FOREIGN_SALES_COUNT]: '',
    [REQUEST_FIELDS.AVERAGE_SALE_AMOUNT]: ''
  });

  function handleChange(event) {
    setFormValues((formValues) => ({
      ...formValues,
      [event.target.name]: event.target.value
    }));
  }

  // Adjust invalid input values on blur
  function handleCountFieldBlur(event) {
    const intValue = Number.parseInt(event.target.value, 10);
    setFormValues((formValues) => ({
      ...formValues,
      [event.target.name]: isSalesCountValid(intValue) ? `${intValue}` : ''
    }));
  }

  function handleAverageSaleAmountBlur(event) {
    const floatValue = Number.parseFloat(event.target.value);
    setFormValues((formValues) => ({
      ...formValues,
      [REQUEST_FIELDS.AVERAGE_SALE_AMOUNT]: isAverageSaleAmountValid(floatValue)
        ? `${floatValue}`
        : ''
    }));
  }

  return (
    <form action={action}>
      {[
        {
          field: REQUEST_FIELDS.LOCAL_SALES_COUNT,
          label: 'Local Sales Count',
          inputMode: 'numeric',
          pattern: '[0-9]*',
          onBlur: handleCountFieldBlur
        },
        {
          field: REQUEST_FIELDS.FOREIGN_SALES_COUNT,
          label: 'Foreign Sales Count',
          inputMode: 'numeric',
          pattern: '[0-9]*',
          onBlur: handleCountFieldBlur
        },
        {
          field: REQUEST_FIELDS.AVERAGE_SALE_AMOUNT,
          label: 'Average Sale Amount',
          required: true,
          onBlur: handleAverageSaleAmountBlur
        }
      ].map(({ field, label, ...inputProps }) => (
        <div key={field} className={styles.field}>
          <label htmlFor={field}>{label}</label>
          <div className={styles.inputContainer}>
            <input
              name={field}
              id={field}
              value={formValues[field]}
              onChange={handleChange}
              {...inputProps}
              {...(validationErrors[field] && {
                'aria-invalid': true,
                'aria-describedby': getErrorId(field)
              })}
            />
          </div>
        </div>
      ))}
      <button type="submit" disabled={isSubmitDisabled}>Calculate</button>
    </form>
  );
}

export default CommissionForm;

