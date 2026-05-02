import fs from "fs";

const structure = [
  "src/components/MovieCard.jsx",
  "src/components/SearchBar.jsx",
  "src/components/Navbar.jsx",
  "src/pages/Home.jsx",
  "src/pages/MovieDetails.jsx",
  "src/services/api.js",
  "src/styles/main.css",
];

structure.forEach((file) => {
  const dir = file.substring(0, file.lastIndexOf("/"));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, "");
});

console.log("✅ Folder structure created!");