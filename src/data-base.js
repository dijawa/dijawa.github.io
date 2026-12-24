// Where the folders data/ and assets/{metro,landmarks,terrain} are served.
// Change this one value and build to move them: version-app.mjs copies it to
// sw.js and to the preloads in index.html. Another host must send the header
// Access-Control-Allow-Origin.
export const DATA_BASE='./';
export const dataUrl=path=>DATA_BASE+path;
