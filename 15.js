const filterValues = (arr) =>
  arr.filter((v) => v !== false && v !== null && v !== 0 && v !== '');

console.log(filterValues([58, '', 'abcd', true, null, false, 0]));
