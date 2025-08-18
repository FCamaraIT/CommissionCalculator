/**
 * @param {number} intValue
 */
export function isSalesCountValid(intValue) {
  return !Number.isNaN(intValue) && intValue >= 0;
}

/**
 * @param {number} floatValue
 */
export function isAverageSaleAmountValid(floatValue) {
  return (
    !Number.isNaN(floatValue) && Number.isFinite(floatValue) && floatValue > 0
  );
}

/**
 * @param {string} salesCountValue
 */
export function getSalesCountValidationResult(salesCountValue) {
  const intValue = Number.parseInt(salesCountValue, 10);

  return salesCountValue.trim() === ''
    ? { error: false, value: 0 }
    : isSalesCountValid(intValue)
      ? { error: false, value: intValue }
      : { error: true };
}

/**
 * @param {string} averageSaleAmountValue
 */
export function getAverageSaleAmountValidationResult(averageSaleAmountValue) {
  const floatValue = Number.parseFloat(averageSaleAmountValue);

  return isAverageSaleAmountValid(floatValue)
    ? { error: false, value: floatValue }
    : { error: true };
}

export function getErrorId(fieldId) {
  return `${fieldId}-error`;
}
