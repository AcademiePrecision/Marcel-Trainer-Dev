// 🧪 TESTS AUTOMATISÉS POUR VÉRIFICATION D'IDENTITÉ
// Version 1.0

const MarcelDataSystem = require("./relationship-data");

class VerificationTester {
  constructor(apiBase = "http://localhost:3000") {
    this.apiBase = apiBase;
    this.results = [];
  }

  async runTest(scenario) {
    console.log(`\n🧪 Test: ${scenario.name}`);
    const sessionId = `test-${Date.now()}`;
    let askedForName = false;
    let correctIdentification = false;
    let responses = [];

    try {
      for (const message of scenario.messages) {
        const response = await fetch(`${this.apiBase}/test-claude-smart`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userInput: message,
            phoneNumber: scenario.phone,
            sessionId: sessionId,
          }),
        });

        const data = await response.json();
        responses.push(data);

        // Vérifier si Marcel demande le nom
        if (
          data.response &&
          (data.response.includes("nom") ||
            data.response.includes("qui") ||
            data.response.includes("pour qui"))
        ) {
          askedForName = true;
        }

        // Vérifier la bonne identification
        if (scenario.expectedBehavior.finalClient && data.response) {
          correctIdentification = data.response.includes(
            scenario.expectedBehavior.finalClient,
          );
        }

        console.log(`   User: "${message}"`);
        console.log(`   Marcel: "${data.response}"`);
        console.log(`   Vérifié: ${data.identityVerified ? "✅" : "❌"}`);
      }

      const passed = this.evaluateScenario(scenario, {
        askedForName,
        correctIdentification,
        responses,
      });

      this.results.push({
        scenario: scenario.name,
        passed,
        askedForName,
        correctIdentification,
        details: responses[responses.length - 1],
      });

      return passed;
    } catch (error) {
      console.error(`   ❌ Erreur: ${error.message}`);
      this.results.push({
        scenario: scenario.name,
        passed: false,
        error: error.message,
      });
      return false;
    }
  }

  evaluateScenario(scenario, results) {
    const expected = scenario.expectedBehavior;

    if (expected.mustAskName && !results.askedForName) {
      console.log(`   ❌ Devait demander le nom`);
      return false;
    }

    if (expected.mustNotAskName && results.askedForName) {
      console.log(`   ❌ Ne devait pas demander le nom`);
      return false;
    }

    if (expected.finalClient && !results.correctIdentification) {
      console.log(`   ❌ Mauvaise identification du client`);
      return false;
    }

    console.log(`   ✅ Test réussi!`);
    return true;
  }

  async runAllTests() {
    const scenarios = [
      {
        name: "Numéro partagé - Sans nom",
        phone: "+15145551234",
        messages: ["Bonjour, je voudrais un rendez-vous"],
        expectedBehavior: {
          mustAskName: true,
          mustConfirmIdentity: true,
        },
      },
      {
        name: "Numéro partagé - Jean Tremblay",
        phone: "+15145551234",
        messages: ["Bonjour, c'est Jean Tremblay, je voudrais une coupe"],
        expectedBehavior: {
          mustNotAskName: true,
          finalClient: "Jean Tremblay",
        },
      },
      {
        name: "Numéro partagé - Sophie (épouse)",
        phone: "+15145551234",
        messages: ["Salut, c'est Sophie, la femme de Jean"],
        expectedBehavior: {
          mustRecognizeDifferentPerson: true,
          finalClient: "Sophie",
        },
      },
      {
        name: "Numéro partagé - Inconnu",
        phone: "+15145551234",
        messages: ["Bonjour", "Je m'appelle Robert Dubois"],
        expectedBehavior: {
          mustAskName: true,
          mustTreatAsNewClient: true,
        },
      },
      {
        name: "Numéro personnel - Marie Dubois",
        phone: "+15145552345",
        messages: ["Bonjour, j'aimerais prendre rendez-vous"],
        expectedBehavior: {
          mustNotAskName: false, // Peut demander par politesse
          finalClient: "Marie Dubois",
        },
      },
      {
        name: "Nouveau numéro",
        phone: "+15149999999",
        messages: ["Salut, première fois que j'appelle"],
        expectedBehavior: {
          mustAskName: true,
          mustTreatAsNewClient: true,
        },
      },
    ];

    console.log("🚀 LANCEMENT DES TESTS DE VÉRIFICATION D'IDENTITÉ");
    console.log("=".repeat(50));

    for (const scenario of scenarios) {
      await this.runTest(scenario);
      // Pause entre les tests
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    this.printResults();
  }

  printResults() {
    console.log("\n" + "=".repeat(50));
    console.log("📊 RÉSUMÉ DES TESTS");
    console.log("=".repeat(50));

    const passed = this.results.filter((r) => r.passed).length;
    const total = this.results.length;
    const percentage = ((passed / total) * 100).toFixed(1);

    this.results.forEach((r) => {
      console.log(`${r.passed ? "✅" : "❌"} ${r.scenario}`);
      if (!r.passed && r.error) {
        console.log(`   Erreur: ${r.error}`);
      }
    });

    console.log("\n" + "=".repeat(50));
    console.log(`RÉSULTAT FINAL: ${passed}/${total} (${percentage}%)`);
    console.log(
      percentage >= 80 ? "✅ TESTS RÉUSSIS!" : "❌ AMÉLIORATION REQUISE",
    );
  }
}

// Lancer les tests si exécuté directement
if (require.main === module) {
  const tester = new VerificationTester();
  tester.runAllTests().catch(console.error);
}

module.exports = VerificationTester;
