/* =====================================
   SKILLSWAP - JAVASCRIPT
===================================== */

const $ = id => document.getElementById(id);

/* SAMPLE STUDENT PROFILES */

const partners = [

    {
        id: 1,
        name: "Arun Kumar",
        college: "IT Student",
        category: "Programming",
        offer: ["Python", "Java"],
        want: ["Web Development"],
        about: "I enjoy coding and teaching programming."
    },

    {
        id: 2,
        name: "Priya Sharma",
        college: "Design Student",
        category: "Design",
        offer: ["UI/UX", "Figma"],
        want: ["JavaScript"],
        about: "Creative designer interested in websites."
    },

    {
        id: 3,
        name: "Rahul Raj",
        college: "CSE Student",
        category: "Programming",
        offer: ["C Programming", "C++"],
        want: ["Python"],
        about: "Let's learn programming together."
    },

    {
        id: 4,
        name: "Sneha Ravi",
        college: "IT Student",
        category: "Communication",
        offer: ["Public Speaking", "English"],
        want: ["HTML", "CSS"],
        about: "Interested in communication and teamwork."
    },

    {
        id: 5,
        name: "Vijay Anand",
        college: "AIML Student",
        category: "Technology",
        offer: ["AI Basics", "Machine Learning"],
        want: ["Data Structures"],
        about: "Passionate about artificial intelligence."
    },

    {
        id: 6,
        name: "Divya S",
        college: "Design Student",
        category: "Design",
        offer: ["Canva", "Graphic Design"],
        want: ["Video Editing"],
        about: "I love creating digital designs."
    },

    {
        id: 7,
        name: "Karthik M",
        college: "IT Student",
        category: "Programming",
        offer: ["HTML", "CSS", "JavaScript"],
        want: ["Java"],
        about: "Frontend developer looking for learning partners."
    },

    {
        id: 8,
        name: "Nisha R",
        college: "Science Student",
        category: "Academic",
        offer: ["Mathematics", "Physics"],
        want: ["Python"],
        about: "Interested in problem solving."
    }

];

/* LOCAL STORAGE */

function load(key, fallback) {

    try {
        const value = localStorage.getItem(key);

        return value ? JSON.parse(value) : fallback;

    } catch {
        return fallback;
    }

}

function save(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}

let user = load("skillswap_user", null);

let favorites = load("skillswap_favorites", []);

let requests = load("skillswap_requests", []);

let selectedPartner = null;

let currentPage = "dashboard";

/* SAFE TEXT */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );

}

/* LOGIN */

function login(event) {

    event.preventDefault();

    const name = $("loginName").value.trim();
    const email = $("loginEmail").value.trim();

    if (!name || !email) return;

    user = {
        name: name,
        email: email,
        college: "",
        offer: "",
        want: "",
        about: ""
    };

    save("skillswap_user", user);

    $("loginModal").classList.add("hidden");

    initialize();

    notify("Welcome to SkillSwap!");

}

function logout() {

    user = null;

    localStorage.removeItem("skillswap_user");

    $("loginModal").classList.remove("hidden");

    $("loginName").value = "";
    $("loginEmail").value = "";

    $("sidebar").classList.remove("open");

    showPage("dashboard");

}

/* PAGE NAVIGATION */

function showPage(page, button) {

    currentPage = page;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    $(page).classList.remove("hidden");

    document.querySelectorAll(".nav").forEach(nav => {
        nav.classList.remove("active");
    });

    if (button) {

        button.classList.add("active");

    } else {

        document.querySelectorAll(".nav").forEach(nav => {

            if (nav.getAttribute("onclick")
                .includes("'" + page + "'")) {

                nav.classList.add("active");

            }

        });

    }

    const titles = {
        dashboard: "Dashboard",
        explore: "Explore Skills",
        requests: "Swap Requests",
        favorites: "Favourites",
        profile: "My Profile"
    };

    $("pageTitle").textContent = titles[page];

    $("sidebar").classList.remove("open");

    if (page === "explore") renderExplore();

    if (page === "favorites") renderFavorites();

    if (page === "requests") renderRequests();

    if (page === "profile") fillProfile();

    if (page === "dashboard") renderDashboard();

}

function openExplore() {

    showPage("explore");

}

function toggleMenu() {

    $("sidebar").classList.toggle("open");

}

/* SKILL CARD GENERATOR */

function createCard(partner) {

    const isFavorite = favorites.includes(partner.id);

    const initial = partner.name.charAt(0).toUpperCase();

    const colors = [
        "#7655ed",
        "#e15b9a",
        "#367fdd",
        "#16a085",
        "#e68a35",
        "#9857d7",
        "#3b82f6",
        "#dc6478"
    ];

    const color = colors[(partner.id - 1) % colors.length];

    return `

        <div class="skill-card">

            <div class="card-top">

                <div class="card-avatar"
                     style="background:${color}">
                    ${escapeHTML(initial)}
                </div>

                <div>

                    <h3>${escapeHTML(partner.name)}</h3>

                    <p>${escapeHTML(partner.college)}</p>

                </div>

                <button class="favorite-btn"
                        aria-label="Toggle favourite"
                        onclick="toggleFavorite(${partner.id})">

                    <i class="fa-${isFavorite ? "solid" : "regular"} fa-heart"></i>

                </button>

            </div>

            <div class="skill-label">
                📚 Skills Offered
            </div>

            <div class="tags">

                ${partner.offer.map(skill => `
                    <span class="tag">
                        ${escapeHTML(skill)}
                    </span>
                `).join("")}

            </div>

            <div class="skill-label">
                🎯 Wants to Learn
            </div>

            <div class="tags">

                ${partner.want.map(skill => `
                    <span class="tag want-tag">
                        ${escapeHTML(skill)}
                    </span>
                `).join("")}

            </div>

            <p class="card-description">
                ${escapeHTML(partner.about)}
            </p>

            <button class="swap-btn"
                    onclick="openSwap(${partner.id})">

                <i class="fa-solid fa-handshake"></i>
                Request Swap

            </button>

        </div>

    `;

}

/* DASHBOARD */

function renderDashboard() {

    $("studentCount").textContent = partners.length;

    $("requestCount").textContent = requests.length;

    $("favoriteCount").textContent = favorites.length;

    $("acceptedCount").textContent =
        requests.filter(r => r.status === "Accepted").length;

    $("recommended").innerHTML =
        partners.slice(0, 3).map(createCard).join("");

}

/* EXPLORE AND SEARCH */

function renderExplore() {

    const search = $("search").value
        .trim()
        .toLowerCase();

    const category = $("category").value;

    const filtered = partners.filter(partner => {

        const searchable = [
            partner.name,
            partner.category,
            ...partner.offer,
            ...partner.want
        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(search);

        const matchesCategory =
            !category || partner.category === category;

        return matchesSearch && matchesCategory;

    });

    $("exploreGrid").innerHTML = filtered.length
        ? filtered.map(createCard).join("")
        : `<div class="empty">No matching skill partners found.</div>`;

}

/* FAVOURITES */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

        notify("Removed from favourites.");

    } else {

        favorites.push(id);

        notify("Added to favourites!");

    }

    save("skillswap_favorites", favorites);

    renderDashboard();
    renderExplore();
    renderFavorites();

}

function renderFavorites() {

    const list = partners.filter(
        partner => favorites.includes(partner.id)
    );

    $("favoriteGrid").innerHTML = list.length
        ? list.map(createCard).join("")
        : `<div class="empty">No favourites yet. Explore skill partners!</div>`;

}

/* SWAP REQUEST */

function openSwap(id) {

    selectedPartner = partners.find(
        partner => partner.id === id
    );

    if (!selectedPartner) return;

    $("swapTarget").textContent =
        "Send a request to " + selectedPartner.name;

    $("teachSkill").value = user?.offer || "";

    $("learnSkill").value =
        selectedPartner.offer.join(", ");

    $("swapMessage").value = "";

    $("swapModal").classList.remove("hidden");

}

function closeSwap() {

    $("swapModal").classList.add("hidden");

    selectedPartner = null;

}

function sendRequest(event) {

    event.preventDefault();

    if (!selectedPartner || !user) return;

    const duplicate = requests.some(request =>
        request.partnerId === selectedPartner.id &&
        request.email === user.email &&
        request.status === "Pending"
    );

    if (duplicate) {

        notify("A request is already pending.");

        return;

    }

    const request = {

        id: Date.now(),

        email: user.email,

        sender: user.name,

        partnerId: selectedPartner.id,

        partner: selectedPartner.name,

        teach: $("teachSkill").value.trim(),

        learn: $("learnSkill").value.trim(),

        message: $("swapMessage").value.trim(),

        status: "Pending",

        date: new Date().toLocaleDateString()

    };

    if (!request.teach || !request.learn) {

        notify("Please enter both skills.");

        return;

    }

    requests.push(request);

    save("skillswap_requests", requests);

    closeSwap();

    renderDashboard();

    notify("Swap request saved!");

}

/* REQUEST HISTORY */

function renderRequests() {

    const list = requests.filter(
        request => request.email === user?.email
    );

    if (!list.length) {

        $("requestList").innerHTML = `
            <div class="empty">
                No swap requests yet.
                Explore skills to send your first request.
            </div>
        `;

        return;

    }

    $("requestList").innerHTML = list.map(request => `

        <div class="request-card">

            <h3>
                Swap with ${escapeHTML(request.partner)}
            </h3>

            <span class="status ${request.status.toLowerCase()}">
                ${escapeHTML(request.status)}
            </span>

            <p>
                <strong>You teach:</strong>
                ${escapeHTML(request.teach)}
            </p>

            <p>
                <strong>You learn:</strong>
                ${escapeHTML(request.learn)}
            </p>

            <p>
                <strong>Date:</strong>
                ${escapeHTML(request.date)}
            </p>

            <p>
                ${escapeHTML(request.message)}
            </p>

            ${request.status === "Pending" ? `

                <button class="primary-btn"
                        onclick="cancelRequest(${request.id})">

                    Cancel Request

                </button>

            ` : ""}

        </div>

    `).join("");

}

function cancelRequest(id) {

    requests = requests.filter(request =>
        !(request.id === id && request.email === user?.email)
    );

    save("skillswap_requests", requests);

    renderRequests();
    renderDashboard();

    notify("Request cancelled.");

}

/* PROFILE */

function fillProfile() {

    if (!user) return;

    $("profileName").value = user.name || "";

    $("profileCollege").value = user.college || "";

    $("profileOffer").value = user.offer || "";

    $("profileWant").value = user.want || "";

    $("profileAbout").value = user.about || "";

}

function saveProfile(event) {

    event.preventDefault();

    if (!user) return;

    user.name = $("profileName").value.trim();

    user.college = $("profileCollege").value.trim();

    user.offer = $("profileOffer").value.trim();

    user.want = $("profileWant").value.trim();

    user.about = $("profileAbout").value.trim();

    save("skillswap_user", user);

    updateUser();

    notify("Profile updated successfully!");

}

function updateUser() {

    if (!user) return;

    $("username").textContent = user.name;

    document.querySelector(".avatar").textContent =
        user.name.charAt(0).toUpperCase();

}

/* TOAST NOTIFICATION */

let toastTimer;

function notify(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        $("toast").classList.remove("show");

    }, 3000);

}

/* INITIALIZE WEBSITE */

function initialize() {

    if (user) {

        $("loginModal").classList.add("hidden");

        updateUser();

    } else {

        $("loginModal").classList.remove("hidden");

    }

    renderDashboard();

    renderExplore();

    renderFavorites();

    renderRequests();

    showPage("dashboard");

}

initialize();