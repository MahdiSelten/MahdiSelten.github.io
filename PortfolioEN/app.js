(function () {
    const controls = document.querySelectorAll(".controls .control");
    const sections = document.querySelectorAll(".container");
    const themeBtn = document.querySelector(".theme-btn");

    controls.forEach(button => {
        button.addEventListener("click", () => {
            // Only touch nav buttons and sections: the language buttons also use
            // the "active" class, so a bare querySelector(".active") can hit them.
            controls.forEach(c => c.classList.toggle("active-btn", c === button));
            sections.forEach(s => s.classList.toggle("active", s.id === button.dataset.id));
            window.scrollTo(0, 0);
        });
    });

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });

    // Nav and theme buttons are divs with role="button": make Enter / Space work.
    [...controls, themeBtn].forEach(el => {
        el.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                el.click();
            }
        });
    });
})();
