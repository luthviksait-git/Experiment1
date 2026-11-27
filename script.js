
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const roll = document.getElementById("roll").value;

    const activities = document.querySelectorAll(
        'input[name="activities"]:checked'
    );

    const message = document.getElementById("successMessage");

    if (activities.length === 0) {
        message.textContent = "Please select at least one activity.";
        message.style.color = "red";
        return;
    }

    message.style.color = "green";
    message.textContent =
        "Registration successful! Welcome " + name + ".";

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Roll Number:", roll);

    form.reset();
});
