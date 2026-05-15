document.getElementById("employeeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;

    if(firstName === "" || lastName === "") {
        alert("Please fill all required fields");
        return;
    }

    document.getElementById("message").innerHTML =
        "Employee Form Submitted Successfully!";
});