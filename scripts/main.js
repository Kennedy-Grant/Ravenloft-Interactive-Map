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
    // CREATE MENU TOGGLE
    // -----------------------------------

    const menuToggle = document.createElement("button");

    menuToggle.id = "ravenloft-menu-toggle";
    menuToggle.type = "button";
    menuToggle.setAttribute("aria-label", "Ravenloft Menu Ornament");
    menuToggle.tabIndex = -1;

    // Create ornament image
    const image = document.createElement("img");

    image.src = `modules/${MODULE_ID}/assets/toggle.png`;
    image.alt = "";

    menuToggle.appendChild(image);

    // -----------------------------------
    // STYLE MENU TOGGLE
    // -----------------------------------

    Object.assign(menuToggle.style, {
        position: "fixed",

        top: "44%",
        transform: "translateY(-50%)",

        width: "105px",
        height: "600px",

        padding: "0",
        margin: "0",

        border: "none",
        outline: "none",
        boxShadow: "none",

        background: "transparent",
        backgroundImage: "none",
        appearance: "none",

        pointerEvents: "none",

        zIndex: "100",

        transition: "left 0.1s linear"
    });

    // Style ornament image
    Object.assign(image.style, {
        width: "100%",
        height: "100%",

        objectFit: "contain",
        overflow: "visible",
        pointerEvents: "none",

        filter: "none",
        transition: "filter 0.25s ease"
    });

    // Add ornament to Foundry
    document.body.appendChild(menuToggle);

    // -----------------------------------
    // CREATE GEMSTONE BUTTON
    // -----------------------------------

    const gemButton = document.createElement("div");

    gemButton.id = "ravenloft-gem-button";

    // Style invisible gemstone button
    Object.assign(gemButton.style, {
        position: "fixed",

        width: "65px",
        height: "85px",
        left: "23px",
        top: "247px",
        pointerEvents: "auto",

        padding: "0",
        margin: "0",

        border: "none",
        outline: "none",
        boxShadow: "none",

        background: "transparent",
        backgroundImage: "none",
        appearance: "none",

        borderRadius: "30%",

        cursor: "pointer",

        zIndex: "101"
    });

    // Add gemstone button to Foundry
    menuToggle.appendChild(gemButton);

// -----------------------------------
// GEMSTONE LIGHT EFFECT
// -----------------------------------

// Create light source
const gemLight = document.createElement("div");

Object.assign(gemLight.style, {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: "40px",
    height: "40px",

    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    overflow: "visible",

    background: `radial-gradient(
        circle,
         rgba(255, 60, 60, 0.65) 0%,
         rgba(255, 30, 30, 0.35) 20%,
         rgba(220, 0, 0, 0.15) 45%,
         rgba(180, 0, 0, 0.05) 70%,
        transparent 100%
        )`,

filter: "blur(8px)",
    opacity: "0",
    transition: "opacity 0.3s ease",

    pointerEvents: "none"
});

// Attach light to gemstone button
gemButton.appendChild(gemLight);

// Activate light on hover
gemButton.addEventListener("mouseenter", () => {
    gemLight.style.opacity = "1";
});

// Deactivate light
gemButton.addEventListener("mouseleave", () => {
    gemLight.style.opacity = "0";
});

    // -----------------------------------
    // GEMSTONE CLICK EVENT
    // -----------------------------------

    gemButton.addEventListener("click", () => {

        console.log("Ravenloft Menu Gem Clicked!");

    });

    // -----------------------------------
    // POSITION TOGGLE AND GEMSTONE
    // -----------------------------------

    function updateTogglePosition() {

        const sidebar = ui.sidebar?.element;

        if (!sidebar) return;

    // Get sidebar position
        const sidebarRect = sidebar.getBoundingClientRect();

    // Get ornament width
        const menuToggleWidth =
            menuToggle.getBoundingClientRect().width;

    // Position ornament beside sidebar
        const x =
            sidebarRect.left - menuToggleWidth + 25;

        menuToggle.style.left = `${x}px`;

    }

    // -----------------------------------
    // INITIAL POSITION
    // -----------------------------------

    updateTogglePosition();

    // -----------------------------------
    // TRACK SIDEBAR MOVEMENT
    // -----------------------------------

    const sidebar = ui.sidebar?.element;

    if (sidebar) {

        // Detect sidebar resizing
        const resizeObserver = new ResizeObserver(() => {

            updateTogglePosition();

        });

        resizeObserver.observe(sidebar);

        // Detect sidebar changes
        const mutationObserver = new MutationObserver(() => {

            updateTogglePosition();

        });

        mutationObserver.observe(sidebar, {
            attributes: true,
            attributeFilter: [
                "class",
                "style"
            ]
        });

    }

    // Detect browser resizing
    window.addEventListener(
        "resize",
        updateTogglePosition
    );

    // -----------------------------------
    // MODULE READY
    // -----------------------------------

    console.log(
        `${MODULE_ID} | Menu toggle created successfully!`
    );

});