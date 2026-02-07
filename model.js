const paragraphs = document.querySelectorAll(".paragraphs p");

const colorBtn = document.getElementById("colorBtn");
const boldBtn = document.getElementById("boldBtn");
const toggleBtn = document.getElementById("toggleBtn");

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

colorBtn.addEventListener("click", () => {
    paragraphs.forEach(p => {
        p.style.color = randomColor();
    });
});


boldBtn.addEventListener("click", () => {
    paragraphs.forEach(p => {
        p.style.fontWeight = "bold";
    });
});

 

toggleBtn.addEventListener("click", () => {
    paragraphs.forEach(p => {
        p.style.display = 
            p.style.display === "none" ? "block" : "none";
    });
});
