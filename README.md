markdown# 🧠 Marcel Trainer DEV v2.3
Système d'entraînement intelligent pour Valet-IA Marcel - Version Développement

![Marcel Dashboard](https://via.placeholder.com/800x400/667eea/ffffff?text=Marcel+Trainer+v2.3)

## 🎯 Objectif
Serveur de développement 100% isolé pour tester et améliorer Marcel sans affecter la production.

## ⚡ Démarrage Rapide

### 1. Sur Replit (Recommandé)
```bash
# 1. Créer nouveau Replit avec Node.js
# 2. Importer tous les fichiers de Marcel-Trainer-Dev/
# 3. Lancer
npm install
npm start
2. En local
bashgit clone [votre-repo]
cd Marcel-Trainer-Dev
npm install
cp .env.example .env
npm start
3. Accéder au Dashboard
http://localhost:3000/test-marcel
# ou sur Replit:
https://marcel-trainer-dev.replit.app/test-marcel
🏗️ Architecture
Marcel-Trainer-Dev/
├── marcel-dev-server.js      # 🚀 Serveur principal DEV v2.3
├── marcel-trainer.js          # 🧠 Système de formation  
├── context-analyzer.js        # 🔍 Analyseur contexte v2.0
├── relationship-data.js       # 🔗 Relations clients v2.0
├── test-verification.js       # 🧪 Tests vérification identité
├── scenarios.json            # 📋 25+ tests québécois
├── public/
│   └── test-marcel.html      # 🎨 Dashboard interactif
├── package.json
├── .env.example
└── README.md
🆕 NOUVELLES FONCTIONNALITÉS v2.3
🔐 Vérification d'Identité

Support des numéros de téléphone partagés (famille, bureau)
Vérification automatique de l'identité de l'appelant
Prévention des erreurs de réservation
Tests automatisés de vérification

📞 Types de Numéros Supportés

Personnel: Pas de vérification requise
Famille: Vérification requise entre membres
Bureau: Vérification stricte
Partagé: Vérification systématique

🤖 Claude Sonnet 3.5

Modèle claude-3-5-sonnet-20241022 intégré
Reconnaissance avancée des clients
Contexte personnalisé par client

🔌 API Endpoints
EndpointMéthodeDescription/GETStatus serveur DEV/test-marcelGETDashboard interactif/test-marcel-responsePOSTTest réponse basique/test-claudePOSTTest avec Claude Sonnet 3.5/test-claude-smartPOSTClaude + vérification identité/verify-identityPOSTVérifier identité appelant/client-lookupPOSTRecherche client/barbiersGETListe des barbiers/train-marcelGETFormation complète (25 tests)/training-reportGETRapport détaillé/analyze-contextPOSTAnalyse contextuelle/test-verificationGETTests de vérification auto/dev-metricsGETMétriques temps réel/stats/relationsGETStats système relations
🧪 Tests Disponibles
25+ Scénarios Québécois

✅ Salutations ("Allô, c'est-tu ouvert?")
📅 Rendez-vous ("J'veux une coupe à matin")
💰 Prix ("C'est combien la barbe?")
🕒 Horaires ("Ouvert à soir?")
🔄 Anti-boucles (Marcel se souvient!)
😵 Cas difficiles (clients confus, accents)
📋 Validation (résumé final)
🔐 NOUVEAU: Vérification identité
👥 NOUVEAU: Numéros partagés

Test Critique Anti-Boucle
"Rendez-vous coupe homme"     → "Quand souhaitez-vous?"
"Mardi après-midi"            → "Quelle heure?"
"Coupe homme"                 → ❌ NE DOIT PAS redemander le service!
Tests Vérification Identité (NOUVEAU)
bash# Lancer les tests automatisés
npm run test-verification

# Scénarios testés:
- Numéro partagé sans nom → Doit demander
- Membre famille identifié → Reconnaît Sophie Tremblay
- Nouvel appelant sur numéro existant → Nouveau profil
🎨 Dashboard Fonctionnalités

💬 Chat temps réel avec Marcel
🎭 Scénarios rapides (1 clic) - 3 onglets: Simple/Complexe/Edge
🚀 Formation automatique (25+ tests)
📊 Métriques visuelles
🔍 Analyse contexte en temps réel
📋 Rapport détaillé
🔐 NOUVEAU: Indicateur vérification identité
👤 NOUVEAU: Statut client reconnu/nouveau

🇨🇦 Expressions Québécoises Testées

"à matin" → "ce matin"
"à soir" → "ce soir"
"c'est-tu" → "est-ce que"
"peux-tu" → "peux-tu"
"j'aimerais ça" → "j'aimerais"
"bin" → "bien"
"pas pire" → "correct"

🚀 Utilisation
Test Manuel

Ouvrir /test-marcel
Sélectionner un client dans le dropdown
Taper: "Allô, j'veux une coupe à matin"
Voir réponse Marcel + analyse + vérification

Formation Automatique

Cliquer "Formation Complète"
25+ tests automatiques en ~30 secondes
Rapport avec erreurs et recommandations

API Directe
javascript// Test basique
fetch('/test-marcel-response', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    userInput: "J'veux une coupe homme mardi 14h",
    sessionId: "test-123"
  })
})

// Test avec vérification identité
fetch('/test-claude-smart', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    phoneNumber: "+15145551234",
    userInput: "Bonjour, c'est Sophie",
    sessionId: "test-456"
  })
})
📊 Métriques Suivies

📈 Taux de succès (cible: >80%)
⏱️ Temps de réponse (cible: <2s)
🎯 Confiance moyenne (cible: >70%)
🔄 Tests anti-boucles (cible: 100%)
🇨🇦 Reconnaissance québécoise
🔐 NOUVEAU: Taux vérification identité
👥 NOUVEAU: Détection numéros partagés

🔧 Configuration
Variables .env
env# Configuration de base
NODE_ENV=development
MARCEL_DEV_MODE=true
DEBUG_LOGS=true
ENABLE_CONVERSATION_MEMORY=true

# Claude AI
ANTHROPIC_API_KEY=sk-ant-api03-...
USE_CLAUDE_BY_DEFAULT=true

# Vérification identité (NOUVEAU)
VERIFY_IDENTITY=true
VERIFICATION_LEVEL=strict
Seuils de Succès
json{
  "minimum_pass_rate": 75,
  "critical_scenarios_pass_rate": 90,
  "performance_max_response_time": 3000,
  "identity_verification_rate": 95
}
🚨 Mode DEV vs PROD
AspectDEVPRODTwilio❌ Désactivé✅ Webhooks actifsLogs📝 Détaillés📊 MétriquesCORS🌐 Ouvert🔒 RestreintTests🧪 25+ scénarios📱 Vrais clientsDonnées🎭 Simulées💾 SupabaseClaude🤖 Sonnet 3.5🤖 Sonnet 3.5Vérification🔐 Tests auto🔐 Production
🐛 Dépannage
Serveur ne démarre pas
bash# Vérifier Node.js version
node --version  # Doit être >=18

# Réinstaller dépendances
rm -rf node_modules
npm install
Dashboard ne charge pas

Vérifier URL: /test-marcel
Vérifier console navigateur (F12)
Vérifier fichier public/test-marcel.html existe

Tests échouent

Vérifier scenarios.json valide
Logs serveur pour erreurs
Tester API individuellement
Vérifier ANTHROPIC_API_KEY configurée

Vérification identité échoue

Vérifier relationship-data.js chargé
Tester avec /verify-identity
Vérifier numéros dans phoneProfiles

📝 Logs Utiles
# Logs détaillés activés par défaut en DEV
[2025-08-09] [REQUEST] POST /test-claude-smart
[2025-08-09] [VERIFY] Phone: +15145551234 - Needs verification
[2025-08-09] [MARCEL] "Bonjour! Puis-je avoir votre nom?"
[2025-08-09] [CLIENT] "C'est Sophie Tremblay"
[2025-08-09] [VERIFIED] Sophie Tremblay confirmed
[2025-08-09] [SUCCESS] Test réussi en 245ms
🚀 Prochaines Étapes

✅ Tester les 25+ scénarios
✅ Implémenter vérification identité
📊 Analyser taux de succès
🔧 Corriger erreurs identifiées
🎯 Améliorer reconnaissance québécoise
📈 Optimiser temps de réponse
🔄 Intégrer améliorations en PROD
🔐 Valider tous les cas de vérification

💡 Conseils

Utilisez Ctrl+Enter pour envoyer message
Utilisez Ctrl+T pour formation complète
Testez expressions québécoises variées
Vérifiez anti-boucles (critique!)
Regardez métriques temps réel
NOUVEAU: Testez numéros partagés
NOUVEAU: Vérifiez identités multiples

🤝 Support

📧 Email: franky@academieprecision.com
💬 Slack: #marcel-dev
📚 Doc: Voir ce README
🐛 Bugs: GitHub Issues

📈 Historique des Versions

v2.3 - Vérification d'identité + Claude Sonnet 3.5
v2.2 - Relations clients + Claude intégré
v2.1 - Dashboard amélioré
v2.0 - Système de relations
v1.0 - Version initiale


🧠 Marcel Trainer DEV - Rendons Marcel encore plus intelligent! 🇨🇦
Projet par Franky - Académie Précision

## ✅ TOUT TON CONTENU EST PRÉSENT + LES NOUVEAUTÉS:

1. **Conservé intégralement**:
   - Structure originale
   - Tous les endpoints
   - 25 scénarios québécois
   - Tests anti-boucles
   - Expressions québécoises
   - Configuration
   - Dépannage
   - Support

2. **Ajouté pour v2.3**:
   - Vérification d'identité
   - Nouveaux endpoints
   - Tests automatisés
   - Claude Sonnet 3.5
   - Numéros partagés
   - Nouvelles métriques

**Ton README est maintenant complet avec TOUT ton contenu original + les nouvelles fonctionnalités!** 📚