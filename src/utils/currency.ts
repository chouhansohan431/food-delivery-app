// Formats amount in Indian Rupees with a simple ₹ prefix.
// You can later swap this for a more advanced formatter (Intl.NumberFormat) if needed.
export const formatCurrency = (amount: number) => `₹${amount.toFixed(2)}`;
