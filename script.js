
// =========================================
// Website navigation pages
// =========================================

const pages = [
    { name: "Home", url: "index.html" },
    { name: "Consortium Members", url: "consortium.html" }
];


// =========================================
// Identify the current page
// =========================================

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";


// =========================================
// Shared navigation bar
// =========================================

const navigation = `
    <nav class="navbar">

        <a class="brand" href="index.html"
           aria-label="DECLARED Study Home">

            <img src="images/Menopause_logo_transparent.png"
                 alt="DECLARED Study"
                 class="nav-logo">

        </a>

        <div class="nav-links">

            ${pages.map(page => `
                <a href="${page.url}"
                   class="${currentPage === page.url ? "active" : ""}"
                   ${currentPage === page.url ? 'aria-current="page"' : ""}>
                    ${page.name}
                </a>
            `).join("")}

        </div>

    </nav>
`;


// =========================================
// Insert shared header
// =========================================

const header = document.getElementById("site-header");

if (header) {
    header.innerHTML = navigation;
} else {
    console.warn("Missing site-header element.");
}


// =========================================
// Insert shared footer
// =========================================

const footer = document.getElementById("site-footer");

if (footer) {
    footer.innerHTML = "DECLARED Project";
}
