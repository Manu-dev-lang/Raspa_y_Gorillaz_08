const CACHE = "raspa-cache-v1";

const archivos = [
    "./",
    "./index.html",
    "./main.js", 
    "./canvas.css",
    "./manifest.json", 
    "./icon.jpeg", 
    "./icono.jpg", 
    "./fondoInicio.jpg",
    "./boton.png",
    "./raspado.jpg",
    "./brush.png",
    "./2D.jpg",
    "./noodle.jpg",
    "./vinilo.jpg",
    "./russel.jpg",
    "https://cdn.jsdelivr.net/npm/phaser@3/dist/phaser.js" 
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(archivos))
    );
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then(res => res || fetch(event.request))
    );
});