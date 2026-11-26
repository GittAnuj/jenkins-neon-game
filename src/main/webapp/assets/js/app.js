(function () {
    "use strict";

    const searchInput = document.getElementById("searchInput");
    const filters = document.getElementById("filters");
    const cards = Array.from(document.querySelectorAll(".game-card"));
    const emptyState = document.getElementById("emptyState");
    const toast = document.getElementById("toast");
    let activeCategory = "all";
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
            toast.classList.remove("show");
        }, 2400);
    }

    function filterGames() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach(function (card) {
            const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
            const matchesSearch = card.dataset.name.toLowerCase().includes(query);
            const visible = matchesCategory && matchesSearch;
            card.hidden = !visible;
            if (visible) {
                visibleCount += 1;
            }
        });

        emptyState.hidden = visibleCount !== 0;
    }

    filters.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-filter]");
        if (!button) {
            return;
        }

        activeCategory = button.dataset.filter;
        filters.querySelectorAll(".filter").forEach(function (filter) {
            filter.classList.toggle("active", filter === button);
        });
        filterGames();
    });

    searchInput.addEventListener("input", filterGames);

    document.querySelectorAll(".play-small").forEach(function (button) {
        button.addEventListener("click", function () {
            const gameName = button.closest(".game-card").dataset.name;
            showToast("Launching demo for " + gameName + " — game integration is not configured.");
        });
    });

    document.getElementById("heroPlay").addEventListener("click", function () {
        showToast("Your next adventure is coming soon.");
    });

    document.getElementById("trailerBtn").addEventListener("click", function () {
        showToast("Trailer preview is not configured in this demo.");
    });

    document.getElementById("upgradeBtn").addEventListener("click", function () {
        showToast("Pro membership demo — no purchase is available.");
    });

    document.addEventListener("keydown", function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput.focus();
        }
    });
}());
