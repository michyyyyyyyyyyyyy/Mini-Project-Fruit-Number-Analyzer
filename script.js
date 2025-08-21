const BASE_NUMBER = 10;

document.getElementById("analyzerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get inputs
  let name = document.getElementById("name").value;
  let userNumber = parseInt(document.getElementById("number").value);
  let sentence = document.getElementById("sentence").value;
  let fruits = [
    document.getElementById("fruit1").value,
    document.getElementById("fruit2").value,
    document.getElementById("fruit3").value
  ];

  // Arithmetic
  let sum = BASE_NUMBER + userNumber;
  let difference = BASE_NUMBER - userNumber;
  let product = BASE_NUMBER * userNumber;
  let quotient = (userNumber !== 0) ? (BASE_NUMBER / userNumber) : "undefined";

  // Strings
  let upper = sentence.toUpperCase();
  let lower = sentence.toLowerCase();

  // If & Ternary
  let ifCheck = (userNumber >= 0) ? "positive" : "negative";
  let ternaryCheck = (userNumber >= 0) ? "positive" : "negative";

  // Loops
  let forLoop = "";
  for (let i = 1; i <= userNumber; i++) {
    forLoop += i + " ";
  }

  let whileLoop = "";
  let counter = 5;
  while (counter > 0) {
    whileLoop += counter + " ";
    counter--;
  }

  // Function
  function greetUser(name) {
    return `Hello, ${name}!`;
  }

  // Build Results with styled sections
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("output").innerHTML = `
    <div class="result-section">
      <h3>Greeting</h3>
      <p>${greetUser(name)}</p>
    </div>

    <div class="result-section">
      <h3>Arithmetic (Base = ${BASE_NUMBER})</h3>
      <p>Sum: ${sum}<br>Difference: ${difference}<br>Product: ${product}<br>Quotient: ${quotient}</p>
    </div>

    <div class="result-section">
      <h3>Sentence Cases</h3>
      <p>Uppercase: ${upper}<br>Lowercase: ${lower}</p>
    </div>

    <div class="result-section">
      <h3>Number Check</h3>
      <p>Using IF: ${ifCheck}<br>Using Ternary: ${ternaryCheck}</p>
    </div>

    <div class="result-section">
      <h3>Loops</h3>
      <p>For loop (1 to your number): ${forLoop}</p>
      <p>While loop (countdown from 5): ${whileLoop}</p>
    </div>

    <div class="result-section">
      <h3>Favorite Fruits</h3>
      <p>${fruits.join(", ")}</p>
    </div>
  `;
});
