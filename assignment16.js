function calculator() {
  let running = true;

  while (running) {
    let choice = prompt(
      "○ Please select an option:\n" +
      "○ Press 1 to add\n" +
      "○ Press 2 to subtract\n" +
      "○ Press 3 to multiply\n" +
      "○ Press 4 to divide\n" +
      "○ Press 5 to quit"
    );

    
    choice = Number(choice);

    if (choice >= 1 && choice <= 4) {
      let num1 = Number(prompt("Enter the first number:"));
      let num2 = Number(prompt("Enter the second number:"));
      let result;

      if (choice === 1) {
        result = num1 + num2;
        alert("Result: " + result);
      } else if (choice === 2) {
        result = num1 - num2;
        alert("Result: " + result);
      } else if (choice === 3) {
        result = num1 * num2;
        alert("Result: " + result);
      } else if (choice === 4) {
        if (num2 === 0) {
          alert("Cannot divide by zero!");
        } else {
          result = num1 / num2;
          alert("Result: " + result);
        }
      }
    } else if (choice === 5) {
      alert("Goodbye!");
      running = false;
    } else {
      alert("Please select a valid option.");
    }
  }
}


calculator();