/**
 * Ravenloft Interactive Map
 * Foundry VTT Version 14
 * 
 * Main module entry point
 */

const MODULE_ID = "ravenloft-interactive-map";

// Foundry initialization
Hooks.once(`init`, () => {
    console.log(`${MODULE_ID} | Initializing module...`);
});

// Foundry ready
Hooks.once(`ready`, () => {
    console.log(`${MODULE_ID} | Module successfully loaded!.`);
});
