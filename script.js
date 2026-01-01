function scrollToForm() {
  document.getElementById("submit").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("problemForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message");

  message.style.color = "green";
  message.textContent = `Thank you ${name}! Your problem has been submitted successfully.`;

  this.reset();
});

const cacheName = "problemsolve-v1";
const filesToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});

