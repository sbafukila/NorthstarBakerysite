const contactForm = document.getElementById("contact-form");
document.getElementById("name").value = localStorage.getItem("customerName") || "";
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let isValid = true;
    document.getElementById("name-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    const name = document.getElementById("name").value.trim();
if (name === "") {
    document.getElementById("name-error").textContent = "Please enter your name";
    isValid = false;}

    const message = document.getElementById("message").value.trim();

    if (message === "") {
       document.getElementById("message-error").textContent = "Please enter a message.";
       isValid = false;
    }

    if (!isValid) {
    return;
    }

    localStorage.setItem("customerName", name);
   alert("Thank you! Your form was completed successfully.");
    contactForm.reset();
});