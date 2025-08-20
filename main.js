//  This variable reflects my current age.

var myAge = 34;

//  This variable sets the age of what is considered my early years.

var earlyYears = 2;

//  This multiples my early years by 10.5.

earlyYears *= 10.5;


//  This variable takes my current age and subtracts 2 years from the value.

var laterYears = myAge - 2;

//  This shows my current age in dog years.

laterYears *= 4

console.log(earlyYears);

console.log(laterYears);

//   This shows my age in dog years.

var myAgeInDogYears = earlyYears + laterYears;

//   Sets the variable of my name and returns my name to all lower case letters.

const name = 'Katharina';

myName = name.toLowerCase();

//  The below statement interpolates the above variables and enters it into a string. 

console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears} years old in dog years.`);
