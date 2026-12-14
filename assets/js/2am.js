let targetElement = document.querySelector("h2 a");

targetElement.addEventListener("mouseover", function() {
    targetElement.innerText = "7 P.M.";
});

targetElement.addEventListener("mouseout", function() {
    targetElement.innerText = "2 A.M.";
});