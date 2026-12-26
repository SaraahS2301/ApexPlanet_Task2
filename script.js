let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");


addBtn.addEventListener("click", function() {

    let task = taskInput.value;
    if (task.trim() === "") {
    alert("Please enter a task!");
    return;
}

    let li = document.createElement("li");

    li.textContent = task;

    let removeBtn = document.createElement("button");

    removeBtn.textContent = "Remove";

    li.appendChild(removeBtn);

    removeBtn.addEventListener("click", function() {

        li.remove();

    });

    taskList.appendChild(li);

    taskInput.value = "";

});
let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
    }
    else if (!emailPattern.test(email)) {
        alert("Please enter a valid email!");
    }
    else {
        document.getElementById("formMessage").textContent =
            "Form submitted successfully!";

        contactForm.reset();
    }

});