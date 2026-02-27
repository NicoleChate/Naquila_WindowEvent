// START BUTTON
document.getElementById("start-btn").addEventListener("click", function () {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("loading").style.display = "flex";
    startLoading();
});

// LOADING
function startLoading() {
    let progress = 0;
    const bar = document.querySelector(".loader-progress");

    const interval = setInterval(function () {
        progress += 5;
        bar.style.width = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);
            document.getElementById("loading").style.display = "none";
        }
    }, 100);
}

// SCROLL
window.addEventListener("scroll", function () {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const percent = (scrollTop / docHeight) * 100;

    document.getElementById("progress-bar").style.width = percent + "%";
    document.getElementById("xp").textContent = Math.round(percent);
    document.getElementById("xp-bar").style.width = percent + "%";

    const level = Math.min(5, Math.floor(percent / 20) + 1);
    document.getElementById("level").textContent = level;

    document.querySelectorAll("section").forEach(function (section) {
        if (scrollTop + window.innerHeight > section.offsetTop + 100) {
            section.classList.add("unlocked");
            animateSection(section);
        }
    });

    if (percent >= 70) {
        document.getElementById("boss-warning").style.display = "block";
    } else {
        document.getElementById("boss-warning").style.display = "none";
    }
});


function animateSection(section) {
    let position = 50;
    let opacity = 0;

    section.style.transform = "translateY(50px)";
    section.style.opacity = 0;

    const animation = setInterval(function () {
        position -= 2;
        opacity += 0.05;

        section.style.transform = "translateY(" + position + "px)";
        section.style.opacity = opacity;

        if (position <= 0) {
            clearInterval(animation);
            section.style.transform = "translateY(0px)";
            section.style.opacity = 1;
        }
    }, 20);
}

// HUD
function updateHUD() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    document.getElementById("width").textContent = w;
    document.getElementById("height").textContent = h;

    if (w < 640) {
        document.getElementById("device").textContent = "Mobile";
    } else if (w < 1024) {
        document.getElementById("device").textContent = "Tablet";
    } else {
        document.getElementById("device").textContent = "Desktop";
    }
}

window.addEventListener("resize", updateHUD);
updateHUD();


document.addEventListener("DOMContentLoaded", function () {
    const backToTopBtn = document.getElementById("back-to-top");

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});