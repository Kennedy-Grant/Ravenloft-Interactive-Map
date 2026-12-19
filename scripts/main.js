/**
 * Ravenloft Interactive Menu
 * Main.js
 * Foundry VTT v14
 */

import { MenuToggle } from "./MenuToggle.js";

const MODULE_ID = "ravenloft-interactive-menu";

// -----------------------------------
// FOUNDRY INITIALIZATION
// -----------------------------------

Hooks.once("init", () => {

    console.log(`${MODULE_ID} | Initializing...`);

});

// -----------------------------------
// FOUNDRY READY
// -----------------------------------

Hooks.once("ready", () => {

    console.log(`${MODULE_ID} | Ready!`);

    // Create menu toggle
    const menuToggle = new MenuToggle();

    // Initialize toggle
    menuToggle.initialize();

    // Expose toggle through module API
    const module = game.modules.get(MODULE_ID);

    if (module) {

        module.api = {
            menuToggle
        };

    }

    console.log(`${MODULE_ID} | Module loaded successfully!`);

});