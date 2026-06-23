// calculate age from the birthdate

// The function must handle leap years and varing numbers of days
// in each month accurately

// The age should based on the current date

function checkingAge(date) {
  let todayDate = new Date();
  let birthDate = new Date(date);
  let final = todayDate.getFullYear() - birthDate.getFullYear();
  console.log(final);
}

checkingAge("2002-06-22");
