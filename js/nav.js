(function () {
    const page = (location.pathname.split("/").pop() || "").toLowerCase();

    const previousPages = {
        "chapter1.html": { href: "index.html", label: "Back" },
        "chapter2.html": { href: "chapter1.html", label: "Back" },
        "chapter3.html": { href: "chapter2.html", label: "Back" },
        "chapter4.html": { href: "chapter3.html", label: "Back" },
        "chapter5.html": { href: "chapter4.html", label: "Back" },
    };

    const prev = previousPages[page];
    if (!prev) return;

    const link = document.createElement("a");
    link.href = prev.href;
    link.className = "nav-back";
    link.setAttribute("aria-label", "Go to previous page");
    link.innerHTML = `<span aria-hidden="true">←</span> ${prev.label}`;
    document.body.appendChild(link);
})();
