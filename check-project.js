// check-project.js - Script de diagnostic complet
const fs = require("fs");
const path = require("path");

console.log("\n🔍 DIAGNOSTIC DU PROJET MARCEL TRAINER\n");
console.log("=".repeat(50));

// Liste des fichiers requis
const requiredFiles = [
  { name: "index.js", type: "Lanceur principal", critical: true },
  { name: "marcel-dev-server.js", type: "Serveur Express", critical: true },
  { name: "package.json", type: "Configuration NPM", critical: true },
  { name: "package-lock.json", type: "Verrouillage versions", critical: false },
  { name: "scenarios.json", type: "Tests (25 scénarios)", critical: true },
  { name: "marcel-trainer.js", type: "Module de formation", critical: true },
  { name: "context-analyzer.js", type: "Analyseur contexte", critical: true },
  { name: "relationship-data.js", type: "Relations clients", critical: true },
  { name: "test-verification.js", type: "Tests vérification", critical: false },
  { name: "public/test-marcel.html", type: "Dashboard UI", critical: true },
  { name: ".env", type: "Variables environnement", critical: false },
  { name: "README.md", type: "Documentation", critical: false },
];

let allGood = true;
let criticalMissing = false;

console.log("\n📁 VÉRIFICATION DES FICHIERS:\n");

requiredFiles.forEach((file) => {
  const filePath = path.join(__dirname, file.name);

  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    const size = (stats.size / 1024).toFixed(1);
    const lines =
      file.name.endsWith(".json") ||
      file.name.endsWith(".js") ||
      file.name.endsWith(".html")
        ? fs.readFileSync(filePath, "utf8").split("\n").length
        : 0;

    console.log(
      `✅ ${file.name.padEnd(25)} - ${size}KB${lines ? ` (${lines} lignes)` : ""} - ${file.type}`,
    );
  } else {
    const icon = file.critical ? "❌" : "⚠️";
    console.log(`${icon} ${file.name.padEnd(25)} - MANQUANT! - ${file.type}`);
    allGood = false;
    if (file.critical) criticalMissing = true;
  }
});

// Vérifier le dossier node_modules
console.log("\n📦 DÉPENDANCES:\n");
if (fs.existsSync("node_modules")) {
  const modules = fs.readdirSync("node_modules");
  console.log(`✅ node_modules/ présent (${modules.length} packages)`);

  // Vérifier les dépendances critiques
  const criticalDeps = ["express", "cors", "@anthropic-ai"];
  criticalDeps.forEach((dep) => {
    if (modules.includes(dep)) {
      console.log(`  ✅ ${dep} installé`);
    } else {
      console.log(`  ⚠️ ${dep} non trouvé`);
    }
  });
} else {
  console.log("❌ node_modules/ MANQUANT - Lance: npm install");
  criticalMissing = true;
}

// Vérifier la configuration
console.log("\n⚙️ CONFIGURATION:\n");

try {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
  console.log(`📦 Nom: ${packageJson.name}`);
  console.log(`📦 Version: ${packageJson.version}`);
  console.log(`📦 Scripts disponibles:`);
  Object.keys(packageJson.scripts || {}).forEach((script) => {
    console.log(`   - npm run ${script}`);
  });
} catch (e) {
  console.log("❌ Impossible de lire package.json");
}

// Vérifier scenarios.json
console.log("\n🧪 SCÉNARIOS DE TEST:\n");
try {
  const scenarios = JSON.parse(fs.readFileSync("scenarios.json", "utf8"));
  console.log(`✅ scenarios.json valide`);
  console.log(`📋 ${scenarios.scenarios.length} scénarios configurés`);

  // Compter par catégorie
  const categories = {};
  scenarios.scenarios.forEach((s) => {
    const cat = s.category || "autre";
    categories[cat] = (categories[cat] || 0) + 1;
  });

  console.log(`📊 Répartition:`);
  Object.entries(categories).forEach(([cat, count]) => {
    console.log(`   - ${cat}: ${count} tests`);
  });
} catch (e) {
  console.log(`❌ Erreur scenarios.json: ${e.message}`);
}

// Vérifier les variables d'environnement
console.log("\n🔐 VARIABLES D'ENVIRONNEMENT:\n");
if (fs.existsSync(".env")) {
  const envContent = fs.readFileSync(".env", "utf8");
  const hasApiKey = envContent.includes("ANTHROPIC_API_KEY");
  console.log(`✅ .env présent`);
  console.log(
    `${hasApiKey ? "✅" : "❌"} ANTHROPIC_API_KEY ${hasApiKey ? "configurée" : "non configurée"}`,
  );
} else {
  console.log("⚠️ .env non trouvé (utilise les variables Replit Secrets)");
}

// Test de connectivité
console.log("\n🌐 TEST SERVEUR:\n");
const http = require("http");

const testServer = () => {
  http
    .get("http://localhost:3000/", (res) => {
      if (res.statusCode === 200) {
        console.log("✅ Serveur actif sur port 3000");
      } else {
        console.log(`⚠️ Serveur répond avec code ${res.statusCode}`);
      }
    })
    .on("error", (err) => {
      console.log("❌ Serveur non accessible - Lance: npm start");
    });
};

testServer();

// Résumé final
console.log("\n" + "=".repeat(50));
console.log("📊 RÉSUMÉ:\n");

if (criticalMissing) {
  console.log("❌ ÉTAT: Des fichiers CRITIQUES sont manquants!");
  console.log("   Action: Vérifie les fichiers manquants ci-dessus");
} else if (!allGood) {
  console.log("⚠️ ÉTAT: Projet fonctionnel mais incomplet");
  console.log("   Action: Quelques fichiers optionnels manquent");
} else {
  console.log("✅ ÉTAT: Projet complet et prêt!");
  console.log("   Actions possibles:");
  console.log("   - npm start (lancer le serveur)");
  console.log("   - node marcel-trainer.js (lancer les tests)");
  console.log("   - Ouvrir http://localhost:3000/test-marcel");
}

console.log("\n" + "=".repeat(50) + "\n");
