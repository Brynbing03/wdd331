
const circle = document.querySelector("#demo-circle");
const winner = document.querySelector("#winner");

const attribute = document.querySelector("#attribute");
const cssRule = document.querySelector("#css-rule");
const inlineStyle = document.querySelector("#inline-style");
const important = document.querySelector("#important");

function updateCircle() {

    // Turn the presentation attribute on or off.
    if (attribute.checked) {
        circle.setAttribute("fill", "#edc75f");
    } else {
        circle.removeAttribute("fill");
    }

    // Turn the CSS class on or off.
    circle.classList.toggle("css-fill", cssRule.checked);

    // Turn the inline style on or off.
    if (inlineStyle.checked) {
        circle.style.fill = "#79b894";
    } else {
        circle.style.removeProperty("fill");
    }

    // Turn the important CSS rule on or off.
    circle.classList.toggle("force-fill", important.checked);

    // Display the winning styling channel.
    if (important.checked) {
        winner.textContent = "!important CSS Rule";
    } else if (inlineStyle.checked) {
        winner.textContent = "Inline Style";
    } else if (cssRule.checked) {
        winner.textContent = "CSS Rule";
    } else if (attribute.checked) {
        winner.textContent = "Presentation Attribute";
    } else {
        winner.textContent = "Default SVG Fill";
    }
}

const controls = [
    attribute,
    cssRule,
    inlineStyle,
    important
];

controls.forEach(control => {
    control.addEventListener("change", updateCircle);
});

updateCircle();
