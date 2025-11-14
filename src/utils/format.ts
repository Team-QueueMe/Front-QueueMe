export const formatDate = (date: string) => {
  const numbers = date.replace(/\D/g, '');
  const slicedDate = numbers.slice(0, 8);

  if (slicedDate.length <= 4) {
    // YYYY
    return slicedDate;
  } else if (slicedDate.length <= 6) {
    // YYYY-MM
    return `${slicedDate.slice(0, 4)}-${slicedDate.slice(4)}`;
  } else {
    // YYYY-MM-DD
    return `${slicedDate.slice(0, 4)}-${slicedDate.slice(
      4,
      6,
    )}-${slicedDate.slice(6)}`;
  }
};
