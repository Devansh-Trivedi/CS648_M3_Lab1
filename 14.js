const employees = ['ZAK', 'JESSICA', 'MARK', 'FRED', 'SALLY'];

const showEmployee = function (arr) {
  console.log('Employees:\n');
  for (let emp of arr) console.log(emp);
};

showEmployee(employees);
