// 🚀 MARCEL TRAINER DEV - POINT D'ENTRÉE PRINCIPAL
// =================================================
// Ce fichier lance automatiquement la version 2.2
// avec toutes les fonctionnalités avancées
// =================================================

console.log(`
╔════════════════════════════════════════════════╗
║     🧠 MARCEL TRAINER DEV v2.2                ║
║     Avec Claude-3-5-Sonnet + Relations Clients  ║
║     Démarrage du serveur principal...         ║
╚════════════════════════════════════════════════╝
`);

// Vérifier que nous utilisons la bonne version
const fs = require("fs");
const path = require("path");

// Vérifier l'existence du serveur v2.2
const serverPath = path.join(__dirname, "marcel-dev-server.js");
if (!fs.existsSync(serverPath)) {
    console.error("❌ ERREUR: marcel-dev-server.js non trouvé!");
    console.error(
        "   Ce fichier contient la version 2.2 avec toutes les fonctionnalités.",
    );
    process.exit(1);
}

// Charger et lancer le serveur v2.2
try {
    console.log("📂 Chargement de marcel-dev-server.js (v2.2)...");
    require("./marcel-dev-server.js");
    console.log("✅ Serveur Marcel v2.2 lancé avec succès!");
} catch (error) {
    console.error("❌ Erreur lors du lancement:", error.message);
    console.error("   Vérifiez que toutes les dépendances sont installées.");
    console.error("   Lancez: npm install");
    process.exit(1);
}

// Note importante pour le développeur
console.log(`
💡 RAPPEL IMPORTANT:
   - Version active: 2.2 (avec relations clients)
   - Fichier principal: marcel-dev-server.js
   - Dashboard: http://localhost:3000/test-marcel
   - API Claude: ${process.env.ANTHROPIC_API_KEY ? "✅ Configurée" : "❌ Manquante"}

⚠️  NE PAS utiliser l'ancien code de index.js v2.1!
`);
