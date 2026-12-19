/**
 * Ravenloft Interactive Menu
 * Foundry VTT v14
 */

const MODULE_ID = "ravenloft-interactive-menu";

Hooks.once("init", () => {
    console.log(`${MODULE_ID} | Initializing...`);
});

Hooks.once("ready", () => {

    console.log(`${MODULE_ID} | Ready!`);

    // -----------------------------------
    // CREATE TOGGLE BUTTON
    // -----------------------------------

const menuToggle = document.createElement("button");

menuToggle.id = "ravenloft-menu-toggle";
menuToggle.type = "button";
menuToggle.title = "Open Ravenloft Menu";
menuToggle.setAttribute("aria-label", "Open Ravenloft Menu");

    // Use our custom image
    const image = document.createElement("img");

    image.src = `modules/${MODULE_ID}/assets/toggle.png`;
    image.alt = "";

    menuToggle.appendChild(image);

    // -----------------------------------
    // STYLE TOGGLE BUTTON
    // -----------------------------------

    Object.assign(menuToggle.style, {
        position: "fixed",
        top: "50%",
        transform: "translateY(-50%)",

        width: "70px",
        height: "400px",

        padding: "0",
        margin: "0",

        border: "none",
        background: "transparent",

        cursor: "pointer",
        zIndex: "100",

        transition: "left 0.1s linear"
    });

    Object.assign(image.style, {
        width: "100%",
        height: "100%",
        objectFit: "contain",
        pointerEvents: "none"
    });

    // Add button to Foundry interface
    document.body.appendChild(menuToggle);

    // -----------------------------------
    // POSITION RELATIVE TO SIDEBAR
    // -----------------------------------

    function updateTogglePosition() {

        const sidebar = ui.sidebar?.element;

        if (!sidebar) return;

        const sidebarRect = sidebar.getBoundingClientRect();
        const menuToggleWidth = menuToggle.getBoundingClientRect().width;

        // Position immediately left of sidebar
        const x = sidebarRect.left - menuToggleWidth;

        menuToggle.style.left = `${x}px`;
    }

    // Initial position
    updateTogglePosition();

    // -----------------------------------
    // TRACK SIDEBAR MOVEMENT
    // -----------------------------------

    // Detect sidebar size changes
    const sidebar = ui.sidebar?.element;

    if (sidebar) {

        const resizeObserver = new ResizeObserver(() => {
            updateTogglePosition();
        });

        resizeObserver.observe(sidebar);

        // Detect sidebar attribute changes
        const mutationObserver = new MutationObserver(() => {
            updateTogglePosition();
        });

        mutationObserver.observe(sidebar, {
            attributes: true,
            attributeFilter: ["class", "style"]
        });

    }

    // Detect browser resizing
    window.addEventListener("resize", updateTogglePosition);

    // -----------------------------------
    // TEST BUTTON
    // -----------------------------------

    menuToggle.addEventListener("click", () => {

        console.log("Ravenloft Menu Toggle Clicked!");

    });

    console.log(`${MODULE_ID} | Menu toggle created!`);

});
