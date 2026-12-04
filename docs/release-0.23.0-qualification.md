# Qualification de Palabre 0.23.0

Le candidat fonctionnel vérifié est `bbbbadf` sur Windows. La préparation de la version conserve le même comportement CLI. Elle ajuste le test Relay, la documentation de qualification et les métadonnées du paquet. Le skill livré est en révision 17. Les changements sur les fichiers batch Windows de la PR [#279](https://github.com/JuReyms/Palabre/pull/279) sont hors de ce candidat.

## Paquet et Débat/Ask

- Sur `bbbbadf`, la suite automatisée finale a donné **1 374 réussites, 6 ignorés, aucun échec**, avec le profil Palabre réel inchangé. Un refus d’accès à un verrou fictif lors d’un premier passage Windows ne s’est pas reproduit dans les relances ciblées ni dans la suite finale. La compilation, la validation du skill et la lecture du skill révision 17 depuis le paquet ont réussi.
- Le premier lot sans Codex a donné **6 réussites et 6 délais dépassés** sur les scénarios avec Vibe 3.0.4. Après le passage à Vibe 3.1.5 et le réglage de son modèle par défaut, Vibe a répondu en direct en 6,75 s. Le Débat Vibe–Claude a ensuite réussi via Palabre, avec une synthèse Ollama et un export.
- Le complément a exécuté les **13 scénarios restants** en conservant les critères NDJSON du script officiel. Les 13 ont réussi, dont les huit avec Codex et les cinq autres avec Vibe. Les 14 exports de cette reprise correspondent aux réponses et synthèses capturées. Les onze sessions OpenCode du complément portent le modèle `opencode-go/deepseek-v4.1-flash` et la fin `stop`. La couverture cumulée porte sur chacun des **20 scénarios prioritaires**, sur plusieurs campagnes avec les versions et réglages alors en place.

## Relay

Le smoke initial sous Windows, avec Codex CLI 0.172.0 et Claude Code 2.1.332, a donné **18 vérifications réussies sur 22**. Les deux reprises fermées ont rendu la réponse attendue à partir du contexte précédent, avec une délivrance persistée, l’identité attendue et les exports vérifiés. Le refus de Claude attaché en processus non interactif et son historique inchangé ont également été vérifiés.

- Trois échecs concernaient Codex attaché. Son TUI attendait sur l’avertissement lié à `TERM=dumb`. Le scénario ciblé a ensuite réussi **3 contrôles sur 3** avec `TERM=xterm-256color` dans le processus du pseudo-terminal. Le Relay a renvoyé `target-busy`, code 3 et `not-delivered`, avec le même nombre de fichiers et de lignes d’historique.
- Le quatrième échec venait d’une mention de `computer_use`. La reprise ciblée a retrouvé la mention dans le JSON de télémétrie `feedback_tags`, où elle indique l’état d’un indicateur de fonctionnalité. Avec les surcharges de Relay, l’inventaire MCP indiquait tous les serveurs listés désactivés. Une lecture du catalogue MCP de la session témoin via app-server a indiqué zéro outil pour `computer_use`, aucun serveur initialisé et aucun événement de démarrage observé. La sonde locale avec des serveurs fictifs aux niveaux profil et projet a mesuré deux démarrages et deux outils dans le contrôle, puis zéro démarrage supplémentaire et zéro outil témoin à la reprise.

Ces vérifications ciblées complètent le smoke initial. La neutralisation est qualifiée pour les profils et les parcours testés. Les politiques administrées demandent une qualification dédiée. Les journaux, identifiants de conversation et exports de test restent locaux.
