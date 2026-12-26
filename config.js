// Everything you are likely to change for your own event.
window.GAME_CONFIG = {
    name: "Stock Market Game",
    logo: "logo.svg",

    // Opens the judge console. It is visible in the page source, so treat it as
    // a door sign, not a lock.
    adminPassword: "judge123",

    startingCapital: 1_000_000,
    portfolioMinutes: 8,

    // null = demo mode: the game runs in one browser with no setup.
    // To play across devices, paste your Firebase web config here:
    // firebase: {
    //     apiKey: "...",
    //     authDomain: "...",
    //     databaseURL: "...",
    //     projectId: "...",
    //     appId: "...",
    // },
    firebase: null,
};
