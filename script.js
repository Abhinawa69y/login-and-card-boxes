// color boxes

let colorCard = document.createElement("div");
colorCard.className = "colorCard";

document.getElementById("main").appendChild(colorCard);

let title = document.createElement("h2");
title.innerText = "Color Boxes";

colorCard.appendChild(title);

let colorGrid = document.createElement("div");
colorGrid.className = "colorGrid";

colorCard.appendChild(colorGrid);

let colors = ["Green", "Blue", "Red", "Yellow"];

colors.forEach(function(color) {

    let colorBox = document.createElement("div");

    colorBox.className = "colorBox";
    colorBox.innerText = color;

    colorBox.addEventListener("mouseenter", function() {
        colorBox.style.backgroundColor = color;
    });

    colorBox.addEventListener("mouseleave", function() {
        colorBox.style.backgroundColor = "white";
    });

    colorGrid.appendChild(colorBox);

});

let loginButton = document.createElement("button");
loginButton.className = "loginButton";
loginButton.innerText = "Login Page";

colorCard.appendChild(loginButton);


// login page

let overlay = document.createElement("div");
overlay.className = "overlay";

let loginBox = document.createElement("div");
loginBox.className = "loginBox";

overlay.appendChild(loginBox);

let closeBtn = document.createElement("span");
closeBtn.className = "closeBtn";
closeBtn.innerHTML = "&times;";

loginBox.appendChild(closeBtn);

let heading = document.createElement("h2");
heading.innerText = "Login Page";

loginBox.appendChild(heading);

let username = document.createElement("input");
username.type = "text";
username.placeholder = "Enter Username";

loginBox.appendChild(username);

let password = document.createElement("input");
password.type = "password";
password.placeholder = "Enter Password";

loginBox.appendChild(password);

let submitBtn = document.createElement("button");
submitBtn.className = "submitBtn";
submitBtn.innerText = "Submit";

loginBox.appendChild(submitBtn);


// it opens the login page
loginButton.addEventListener("click", function() {
    document.getElementById("main").appendChild(overlay);
});

closeBtn.addEventListener("click", function() {
    overlay.remove();
});

submitBtn.addEventListener("click", function() {
    overlay.remove();
});

// closes when clicked outside the login boxxx
overlay.addEventListener("click", function(event) {
    if (event.target == overlay) {
        overlay.remove();
    }
});
