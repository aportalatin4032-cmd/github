function calculator() {
  let running = true;

  while (running) {
    let option = prompt(
      "Please select an option:\n" +
      "Press 1 to Add\n" +
      "Press 2 to Subtract\n" +
      "Press 3 to Multiply\n" +
      "Press 4 to Divide\n" +
      "Press 5 to Quit"
    );

    switch (option) {
      case '1':
        let a1 = parseFloat(prompt("Enter the first number:"));
        let b1 = parseFloat(prompt("Enter the second number:"));
        alert(`Result: ${a1} + ${b1} = ${a1 + b1}`);
        break;

      case '2':
        let a2 = parseFloat(prompt("Enter the first number:"));
        let b2 = parseFloat(prompt("Enter the second number:"));
        alert(`Result: ${a2} - ${b2} = ${a2 - b2}`);
        break;

      case '3':
        let a3 = parseFloat(prompt("Enter the first number:"));
        let b3 = parseFloat(prompt("Enter the second number:"));
        alert(`Result: ${a3} × ${b3} = ${a3 * b3}`);
        break;

      case '4':
        let a4 = parseFloat(prompt("Enter the first number:"));
        let b4 = parseFloat(prompt("Enter the second number:"));
        if (b4 === 0) {
          alert("Error: Division by zero is not allowed.");
        } else {
          alert(`Result: ${a4} ÷ ${b4} = ${a4 / b4}`);
        }
        break;

      case '5':
        alert("Goodbye!");
        running = false;
        break;

      default:
        alert("Please select a valid option.");
        break;
    }
  }
}
calculator();