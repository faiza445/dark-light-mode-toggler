const toggleBtn = document.getElementById("toggleBtn"); // Fix: correct method name
let isDarkMode = false;

// Only add the click listener if we found the button
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        if (isDarkMode) {
            // switch to light mode
            document.body.style.backgroundColor = "pink";
            document.body.style.color = "black";
            toggleBtn.textContent = "Switch To Dark Mode";
        } else {
            // switch to dark mode
            document.body.style.backgroundColor = "black";
            document.body.style.color = "white";
            toggleBtn.textContent = "Switch To Light Mode";
        }
        isDarkMode = !isDarkMode;
    });
} 