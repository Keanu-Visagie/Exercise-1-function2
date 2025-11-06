// TODO: Create a function called ‘multiply’ that will take in 3 parameter andmultiplyall 3 
// numbers together. Note: The argument passed must NOT be the same number. 

function multiply(number1, number2, number3) {
	return number1 * number2 * number3;
}

const product = multiply(6, 7, 8);
console.log(product);



const convertToSeconds = function(minutes) {
	return minutes * 60;
}




let fahrenheitToCelsius = function(fahrenheit) {
	return (fahrenheit - 32) * 5 / 9;
}



function reverseString(str) {
	return str.split('').reverse().join('');
}



function countVowels(str) {
	const matches = str.match(/[aeiou]/gi);
	return matches ? matches.length : 0;
}



function isPrime(n) {
	if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n) return false;
	if (n <= 1) return false;
	if (n <= 3) return true;
	if (n % 2 === 0 || n % 3 === 0) return false;
	for (let i = 5; i * i <= n; i += 6) {
		if (n % i === 0 || n % (i + 2) === 0) return false;
	}
	return true;
}