async function loadPage(page)
{
    const response = await fetch(page);
    const html = await response.text();
    document.getElementById("content").innerHTML = html;
}

function changeClass(name)
{
    document.querySelectorAll(".topnav a").forEach(link => {link.classList.remove("active");});
    document.getElementById(name + "button").classList.add("active");
}

function handleNavigation()
{
    const page = window.location.hash.substring(1) || "home";
    const pages = {home: "home.html", projects: "projects.html", wheel: "wheel.html"};

    if (pages[page])
    {
        changeClass(page);
        loadPage(pages[page]);
    }
    else
    {
        window.location.hash = "home";
    }
}

window.addEventListener("hashchange", handleNavigation);
window.addEventListener("DOMContentLoaded", handleNavigation);