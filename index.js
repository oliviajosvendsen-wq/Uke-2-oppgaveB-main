// Oppgave 1: Endre bakgrunnsfargen til teksten
// Det finnes en liste med flere farger

function changeColor() {
    let element = document.getElementById("text");
    element.style.color = "red";
    element.style.backgroundColor = "black";
}

// Oppgave 2: Legge til tekst og endre størrelse på et p-element
function modifyParagraph() {
    let element = document.getElementsByClassName("paragraph");
    let x = document.getElementById("haha");
    element[0].style.display = "none";
    x.style.display= "block";
    x.style.fontSize = "2rem";
}

// Oppgave 3: Lage en to-do liste
function addToDo() {
    let selectedWord = document.querySelector("#wordList").value;
    let listeelemet = document.querySelector("#todoList");
    let selveelemet = document.createElement("li");
    selveelemet.textContent = selectedWord;
    listeelemet.appendChild(selveelemet);
}

// Oppgave 4: Lage en kalender med eventer
function addEvent(day) {
    let eventText = prompt("Legg til en hendelse:");
    let x = document.getElementById(day);
    x.innerHTML =eventText;
}

// Oppgave 5:
document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("themeToggle");
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        document.body.classList.toggle("light-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    })
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.body.classList.add(savedTheme + "-mode");
    } else {
        document.body.classList.add("light-mode");
    }
});

// Oppgave 6:
const input = document.getElementById("liveInput");
const preview = document.getElementById("preview");
const fontSize = document.getElementById("fontSize");
const fontColor = document.getElementById("fontColor");
const fontFamily = document.getElementById("fontFamily");
 
function updatePreview() {
  preview.textContent = input.value || "Din tekst vil vises her.";
  preview.style.fontSize = fontSize.value;
  preview.style.color = fontColor.value;
  preview.style.fontFamily = fontFamily.value;
}
 
input.addEventListener("input", updatePreview);
fontSize.addEventListener("change", updatePreview);
fontColor.addEventListener("change", updatePreview);
fontFamily.addEventListener("change", updatePreview);
 
 
updatePreview();

const images = document.getElementsByClassName("zoom-img");
 
for (let img of images) {
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.2)";
    });
 
    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    });
}
