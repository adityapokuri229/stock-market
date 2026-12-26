// Demo-mode stand-in for the parts of Firebase Realtime Database the game uses.
// Data lives in localStorage, so every tab in this browser shares one game.
const KEY = "stock-market-game";
const watchers = new Set();

function load() {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
}

function read(path) {
    return path.split("/").reduce((node, key) => node?.[key], load()) ?? null;
}

function snapshot(value) {
    return { val: () => value, exists: () => value !== null };
}

function notify() {
    for (const watcher of watchers) watcher();
}

export function getDatabase() {
    return { local: true };
}

export function ref(_db, path) {
    return path;
}

export async function get(path) {
    return snapshot(read(path));
}

export async function set(path, value) {
    const root = load();
    const keys = path.split("/");
    const last = keys.pop();
    let node = root;
    for (const key of keys) node = node[key] ??= {};
    node[last] = value;
    localStorage.setItem(KEY, JSON.stringify(root));
    notify();
}

export function push(path, value) {
    const id = `${Date.now().toString(36).padStart(9, "0")}-${crypto.randomUUID()}`;
    return set(`${path}/${id}`, value);
}

export function onValue(path, callback) {
    let previous;
    const check = () => {
        const value = read(path);
        const serialized = JSON.stringify(value);
        if (serialized === previous) return;
        previous = serialized;
        callback(snapshot(value));
    };
    watchers.add(check);
    queueMicrotask(check);
    return () => watchers.delete(check);
}

// Fires when another tab changes the game.
window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null) notify();
});
