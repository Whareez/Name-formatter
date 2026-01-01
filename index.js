//logic
//Accepts input
//Convert input to uppercase , add initials and also username format generator
//use functions with parametersand return types after implementing the right string methods

const myForm = document.getElementById("myForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const displayFormatter = document.getElementById("displayFormatter");

myForm.addEventListener("submit", function (e) {
  e.preventDefault();

  //Displaying the formatted names
  const fName = firstName.value.trim().toUpperCase();
  const lName = lastName.value.trim().toUpperCase();

  //Generating initials through full name
    const fullName = `${firstName.value} ${lastName.value}`;
    function getInitials(fullName) {
    const initials = fullName
      .trim()
      .toUpperCase()
      .split(" ")
      .map((name) => name.charAt(0))
      .join("");
    return initials;
  }

  //generating username
  function generateUsername(fName, lName) {
    const username = `${fName.charAt(0)}${lName.charAt(0)}${Math.floor(
      Math.random() * 1000
    )}`;
    return username;
  }

  //displaying the formatted result
  displayFormatter.innerHTML = `
        <p>Full Name: ${fName} ${lName}</p>
        <p>Initials: ${getInitials(fullName)}</p>
        <p>Username: ${generateUsername(fName, lName)}</p>
    `;
});
