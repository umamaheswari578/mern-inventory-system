// src/utils/formatPrice.js
export const formatPrice = (value) => {
  return `$${Number(value).toFixed(2).toLocaleString()}`;
};