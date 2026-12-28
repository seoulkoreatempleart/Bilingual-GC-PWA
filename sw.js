const CACHE_NAME = "reader-v2"; //if i make modifications to my website, I make a change to this and write reader-v2

const filePaths = ["./", "./index.html", "./styles/base.css", "./styles/large.css", "./scripts/reader.js", "./images/blue-icon-100.png", "./images/blue-icon-192.png", "./images/blue-icon-512.png", "./site.webmanifest"];
// It knows the folder from where sw.js itself sits. Relative paths in a service worker are resolved from the worker file's own address.
// If it's at:.../Bilingual-GC-PWA/sw.js, then ./ means .../Bilingual-GC-PWA/.
// The same list also works on Live Server, where the address is different.


//  code for install listener
// 1 open my cache
// 2 fill my cache 
async function openCache() {
    const openCacheHolder = await caches.open(CACHE_NAME); //this is like making an empty box. Go to the shelf (caches), open the box labeled reader-v1, wait until it's open, and call that box openCacheHolder."
    await openCacheHolder.addAll(filePaths); //"Wait while the box fetches and stores everything on my list."
}
self.addEventListener("install", (event) => {
    event.waitUntil(openCache()); //This tells the browser not to shut the worker down until the saving is finished.
});

async function getFile(orderSlip) {
    const savedCopy = await caches.match(orderSlip);
    return savedCopy || fetch(orderSlip);
}

self.addEventListener("fetch", (event) => {
    event.respondWith(getFile(event.request)); // answer each request using getFile
})

// self is a built-in object. inside sw.js, it means the service worker itself.
// caches is a built-in object. It's like a shelf that holds boxes (like my website). Each box holds copies of files (eg. index.html)
// .open(CACHE_NAME) is a method (ie: get the box with the label, CACHE_NAME off the shelf). It creates it (ie it's empty) if it doesn't exist yet.
// .match(request) is a method (ie: search every box for whatever file the page needs at a given moment, offline or online. This is why i need to update reader-v1 to reader-v2 or I will keep getting old copies)
// savedCopy is a file stored on the phone. No internet is necessary. if there isn't a file, the value is undefined, (ie: "no value") and fetch(request) runs instead
// fetch(request) is a file from the website, over the internet

// event is the browser's report of what just happened.
// for fetch, the event that happened is "the page asks for a file", so the report includes
// event.request (which file was asked for) and event.respondWith(...) (which means,"here's my answer to it")
// "event" is a name I chose. Inside the function, .request, .respondWith and .waitUntil are built-in

async function deleteOldCaches() {
    const names = await caches.keys();
    //.keys() lists the names of the labels of the boxes 
    for (const name of names) {
        if (name.startsWith("reader-") && name !== CACHE_NAME) {  // "go through every box, and delete it if it's one of my reader's boxes AND isn't the current one.
            await caches.delete(name);
        }
    }
}
self.addEventListener("activate", (event) => {
    event.waitUntil(deleteOldCaches());
});