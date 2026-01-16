
    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");

    profileBtn.addEventListener("click", () => {
        profileMenu.style.display =
            profileMenu.style.display === "block" ? "none" : "block";
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".profile-wrapper")) {
            profileMenu.style.display = "none";
        }
    });

    const bellBtn = document.getElementById("bellBtn");
    const notificationBox = document.getElementById("notificationBox");

    bellBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        notificationBox.style.display =
            notificationBox.style.display === "block" ? "none" : "block";
    });

    // Close when clicking outside
    document.addEventListener("click", function () {
        notificationBox.style.display = "none";
    });