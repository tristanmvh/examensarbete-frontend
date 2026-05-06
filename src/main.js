//service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./serviceworker.js").then(() => {
        console.log("Service Worker registered");
    });
}
