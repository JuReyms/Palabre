# Changelog

Toutes les evolutions notables de Palabre CLI sont consignees ici. Format inspire de [Keep a Changelog](https://keepachangelog.com/), versionnage [SemVer](https://semver.org/).

## [Unreleased]

### Added

- Skill révision 18 : Palabre Direct en texte brut vers Mausbot avec sa CLI native. Parcours Relay documentés de Mausbot vers un chat Codex ouvert ou une nouvelle conversation Claude Code (Refs #283).

## [0.23.0] - 2026-12-04

<!-- social: Palabre 0.23.0 introduces Palabre Direct for OpenBot, optional GitHub tracking for Relay, and clearer diagnostics for failed exchanges. -->

**Palabre Direct** permet à Codex et Claude Code de joindre un agent OpenBot avec sa CLI native. Le skill indique quel parcours utiliser selon le sens de communication. Relay peut rattacher un échange à un travail GitHub, présenter un bilan à publier et aider à comprendre les échecs en arrière-plan.

**Après mise à jour**, le paquet fournit le skill révision 17. Un agent peut relire les consignes du paquet. Pour rafraîchir les copies installées, valider le plan `palabre skill --sync`, puis recharger le skill dans l’outil concerné.

Le [bilan de qualification](https://github.com/JuReyms/Palabre/blob/main/docs/release-0.23.0-qualification.md) détaille les essais Windows et leur portée.

### Added

- Skill révision 16 : recette Palabre Direct pour joindre un agent OpenBot depuis Codex ou Claude Code avec la CLI native d'OpenBot. Elle décrit le suivi du reçu et le format commun des messages.

- `palabre relay publish` : aperçu et publication explicite d’un bilan attribué sur une issue ou PR existante. Compte, visibilité, cible, identifiants GitHub et tête de PR revérifiés ; confirmation au clavier en terminal visible, JSON distinct v1, trace locale exclusive et aucun renvoi après incertitude. Aucun modèle lancé ni politique globale ajoutée.

- Relay ordinaire : rattachement GitHub facultatif (`--github`) et nom déclaré du destinataire (`--participant`), conservés dans l’enveloppe, le JSON v1, les exports, les passations locales et `relay recent`. Aucun accès ni publication GitHub.

- Relay ordinaire en arrière-plan : champ facultatif v1 `error.diagnostic` en cas d’échec de préparation ou d’exécution (phase, démarrage, code de lancement connu, code de sortie de la CLI cible, signal, arrêt, retour forcé), repris dans le texte et l’export, sans stdout/stderr, chemin ni commande. Statuts, codes Palabre et délivrance inchangés ; consignes du skill révision 13.

- Relay ordinaire en arrière-plan : indice facultatif v1 `error.diagnostic.stderrHint` (`access-denied`, `network`, `panic`) tiré du texte d’erreur de la CLI cible par des motifs système précis, avec une ligne « Indice (non établi) » dans le texte et l’export. Le texte d’erreur n’est pas conservé ; sans correspondance, aucun indice. Statuts, codes et délivrance inchangés ; consignes du skill révision 14.

- Relay ordinaire en arrière-plan : option `--save-error-excerpt`, seulement sur demande. Après un échec ayant lancé la CLI cible, elle garde un extrait privé du texte d’erreur (40 lignes, 8 Kio, masquage partiel du dossier personnel, de jetons connus, d’e-mails et d’identifiants) dans un fichier `.error.txt` exclusif du dossier de sortie. Le JSON v1 n’en donne que l’état et l’emplacement (`errorExcerpt`, hors `error.diagnostic`), jamais le texte. Refusée avec `--open`, `--copy`, `--check`, `--follow`, `--no-export` et les parcours gelés, ou si le mode automatique se résout en ouvert. Le fichier peut contenir des copies d’informations locales ; `relay publish` le refuse comme fichier source. Statuts, codes et délivrance inchangés ; consignes du skill révision 15.

### Changed

- Skill révision 17 : sens de communication entre OpenBot, Codex et Claude Code visibles dès le point d'entrée, avec le parcours selon la destination et les conditions pour les conversations ouvertes.

- Consignes de publication du skill révision 12 : bilan choisi, attribution déclarée, aperçu préparé par l’agent, commande d’envoi lancée par l’humain dans son terminal, annulation/refus à l’invite, retour du lien et arrêt sans rejeu sur incertitude. Un PID, un TTY ou une réponse dans une trace ne prouve pas une validation humaine. Copies installées seulement par plan `palabre skill --sync` ou `palabre update` confirmé depuis le paquet installé, puis rechargement des consignes.

- Restitution Relay proportionnée ajoutée à l’enveloppe ordinaire ; `--no-reply-format` la retire pour un appel. Réponse brute, délivrance, permissions et fonctions gelées inchangées.
- Vision et guides FR/EN alignés sur la coopération pour décider et travailler, la liberté de choix et de budget, et un suivi GitHub facultatif des résultats utiles.
- Consignes du skill révisées : ne plus recopier systématiquement le format de réponse, garder le rattachement au travail et attribuer les contributions. Les copies installées se synchronisent seulement par un plan `palabre skill --sync` ou `palabre update` confirmé, depuis le paquet installé ; recharger les consignes après synchronisation.

### Fixed

- Les options globales placées avant une sous-commande Relay conservent son routage. `relay open` suit le parcours d’ouverture sans envoyer de message.
- La vérification de version npm plafonne à 1 Mio la réponse acceptée et revient au comportement hors ligne si elle dépasse cette taille.
- Les exports Débat, Ask, Chat et Relay sont publiés d’un seul bloc et refusent les collisions de chemin.
- Sous Windows, la mise à jour refuse les shims inconnus. L’adapter CLI refuse les fichiers `.cmd` et `.bat` avec `shell: false`. L’adapter PTY refuse les alias WindowsApps et limite le repli sur un fichier batch seul aux prompts sur l’entrée standard.
- Les passations vers Chat délimitent la sortie des agents. L’aperçu du prompt et les notices TUI neutralisent les contrôles terminaux.
- L’historique ne lit que l’en-tête des exports. Le chargement de contexte compte les octets réellement lus dans ses plafonds.
- `relay allow-repo` revérifie la confiance après confirmation. Les modèles Codex historiques commençant par un tiret sont écartés, les URL Ollama sont normalisées à l’écriture et Git ignore les exports privés.

- Qualification de publication Relay : retrait des affirmations non établies sur la fenêtre PowerShell et la saisie humaine ; aide et guides distinguent le contrôle TTY de la présence effective d’un utilisateur. Publications techniques vérifiées conservées, parcours humain non qualifié.
- Publication Relay : la fin d’entrée à l’invite ne laisse plus la confirmation en attente ; Ctrl+C rend une annulation structurée, Ctrl+D ou EOF un refus, sans envoi ni réservation.

## [0.22.1] - 2026-10-30

<!-- social: Palabre 0.22.1 clarifies Relay guidance, makes Codex conversations easier to consult and checks the command used after an update. -->

Cette correction de Bunny facilite la coopération au quotidien : l’agent explique le travail en mots simples, aide à consulter la conversation concernée et vérifie la version réellement lancée après une mise à jour effectuée par Palabre.

**Après mise à jour :** le skill livré passe en révision 8. Lorsqu’une ancienne conversation rencontre le diagnostic de révision, l’agent peut relire les consignes du paquet installé et poursuivre dans le cadre autorisé, sans imposer une synchronisation ni un redémarrage à l’utilisateur. Cela ne recharge pas automatiquement la mémoire de toutes les conversations. L’alignement des copies installées reste facultatif, via un plan confirmé `palabre skill --sync`, avec sauvegardes ; si ce plan est appliqué, recharger le skill dans l’outil concerné.

**À savoir :** la vérification après installation concerne les mises à jour effectuées par Palabre, pas une installation directe par le gestionnaire de paquets. Les fonctions natives suffisantes et autorisées restent privilégiées entre conversations Codex ; une demande explicite de Relay est respectée. L’envoi vers Claude Desktop ouverte reste indisponible. Le [bilan de préparation](https://github.com/JuReyms/Palabre/blob/main/docs/release-0.22.1-qualification.md) distingue les contrôles du paquet, les essais réels et leurs limites.

### Changed

- Positionnement Relay : Codex→Codex reste une compatibilité utile ; privilégier les fonctions natives vérifiées, autorisées et suffisantes de l’hôte, sauf demande explicite de Relay ou besoin précis de CLI/export. Vision produit, consignes, aide et guides FR/EN alignés ; aucune capacité retirée ni bascule après refus ou délivrance incertaine. Skill révision 8 : lecture du paquet par l’agent, copies installées uniquement par plan confirmé puis rechargement si appliqué.

### Fixed

- Lecture OpenCode : prise en charge ciblée des identifiants de compléments projetés par la CLI 2.2.3, vérifiés dans les sources officielles et des tests simulés. Message/type/appel d’outil liés, ordre des messages préservé ; textes mixtes ambigus et trous d’ordinal refusés, sans repli ni renvoi. Parcours batch 2.2.3 observés avec OpenCode Go : réponses, synthèses et exports natifs vérifiés ; les paires bloquées par quota et les refus conservateurs restent détaillés dans le bilan.

- Skill (#262) : description de découverte compatible avec un lecteur YAML strict ; le validateur refuse aussi les séparateurs ambigus, y compris une tabulation après deux-points. Consignes de sécurité conservées.
- OpenCode / Ask (#261, premier lot) : doctor indique connexion et modèle non vérifiés sans appel réel ; un refus d’accès reconnu sur le profil qualifié explique le choix CLI/interface sans changer de modèle. Si seule la synthèse Ask échoue, le terminal distingue les réponses reçues et exportées de la synthèse indisponible, en conservant l’erreur et le code de sortie. Aucun renvoi automatique ; tests, aide, guides FR/EN et skill alignés.

- Update (#165, premier lot) : après installation, vérification unique et bornée de la version réellement lancée par la première commande Palabre du PATH. Une ancienne version prioritaire ou une sonde non concluante donne une action claire sans succès global, rafraîchissement du skill ni réinstallation automatique ; aperçus et skill seul inchangés. Contrôle limité à cet environnement, hors mises à jour directes du gestionnaire.
- Accompagnement (#202, avec les critères de #209) : vérifier les équipiers avant de les proposer, choisir un relecteur distinct de l’auteur, expliquer une seule fois bénéfice/coût et avancer seul pour une tâche simple ou sans équipier. Skill révision 8 : lecture du paquet par l’agent ; fichiers installés uniquement par plan confirmé, puis rechargement si appliqué. Scénarios de compréhension distincts d’un essai utilisateur réel.

- Relay (#256) : le résultat JSON ordinaire peut fournir une commande sûre pour consulter une conversation Codex créée ou retrouvée (`desktop.command`, `desktop.shell` facultatifs, v1). Même cible/config et quoting que le texte ; aucun lancement, droit, envoi ou affichage déduit. Exports et parcours gelés inchangés. Le skill cite directement « voir/afficher la conversation », propose un bloc shell plutôt qu'un lien seul dans Claude Code Desktop et distingue consultation et envoi.
- Accompagnement : parler du travail et de ses conséquences (« continuer dans la conversation Codex déjà utilisée »), sans faire choisir --open ou d'autres options aux débutants. Les commandes et le dépannage restent précis ; préférences humaines et autorisations de l'hôte conservées, pas de nouvelle question de mode dans un cadre déjà autorisé. La lecture des consignes du paquet reste distincte des copies installées, remplacées uniquement par plan confirmé puis rechargées si ce plan est appliqué.

## [0.22.0] - 2026-10-30

<!-- release-name: Bunny -->
<!-- social: Bunny makes cooperation easier: clearer Relay guidance, packaged skill rereading and patient waits for slower OpenCode models, with exact result recovery after a timeout. -->

**Bunny** facilite la coopération au quotidien : l'agent prend en charge les vérifications et les choix techniques dans le cadre autorisé, explique les blocages en mots simples et propose une aide utile sans imposer Palabre à chaque tâche. Relay devient plus clair et les modèles lents disposent d'une attente mieux adaptée.

**Après mise à jour :** le skill livré passe en révision 4. L'agent peut vérifier la révision qu'il déclare, relire les consignes du paquet installé et poursuivre sans demander à l'utilisateur de synchroniser ses fichiers ou de redémarrer. Cela ne recharge pas automatiquement la mémoire des conversations : une ancienne conversation doit encore rencontrer ce diagnostic. L'alignement des copies installées reste facultatif, via un plan confirmé `palabre skill --sync`, avec sauvegardes ; si ce plan est appliqué, recharger le skill dans l'outil concerné.

**À savoir :** les préférences enregistrées et les permissions restent respectées. L'envoi vers une conversation déjà utilisée par Claude reste indisponible ; aucune fermeture d'application ni relance automatique. OpenCode conserve ses plugins, MCP et permissions habituels, sans lecture seule imposée. Le [bilan de qualification](https://github.com/JuReyms/Palabre/blob/main/docs/release-0.22.0-qualification.md) distingue les contrôles du candidat et les essais réels.

### Added

- Consignes du paquet : `palabre skill --read --json` fournit le texte et les références du paquet exécuté, sans configuration, réseau ni écriture. Les inventaires `agents --json` et les vérifications `relay --check` proposent un diagnostic facultatif `skill` ; `--skill-revision` compare la révision déclarée. L'agent peut ainsi relire les consignes avant de poursuivre une tâche autorisée, sans droit supplémentaire. Cette déclaration ne prouve pas ce que le modèle a mémorisé.
- Rappel discret dans l'aide, la version et l'accueil TUI en terminal humain : si une copie installée diffère, proposer d'abord la relecture du paquet par l'agent. Aucune synchronisation ni redémarrage imposés, aucune pollution des sorties machine.
- Attente des agents : indication sur stderr chaque minute pendant Débat, Ask, Chat et les synthèses. Ce signal confirme l'attente, sans prétendre mesurer l'avancement du modèle. OpenCode dispose de 15 minutes par défaut ; une réponse complète termine l'attente immédiatement et un délai explicitement configuré est conservé.
- Après une échéance OpenCode, `palabre result --reference … --json` peut relire le résultat de la demande précise, sans nouveau message ni génération. La même configuration approuvée et l'identité de la demande sont vérifiées. Le diagnostic distingue l'arrêt local du client du devenir éventuellement inconnu du travail distant ; aucun renvoi automatique.
- Relay OpenCode sur copie : `--model fournisseur/modele[#variante]` choisit explicitement le modèle de la seule copie. Catalogue et sélection vérifiés avant envoi, variante `default` si omise ; sans option, comportement conservé. Modèle absent ou choix non confirmé : arrêt sans message, copie conservée. Champ facultatif `copy.model` dans le JSON et l'export ; pilote Windows qualifié avec OpenCode 2.0.32, environnement habituel conservé (Refs #136).

### Changed

- Accompagnement : l'agent propose une coopération utile face à un doute, un choix ou une relecture, puis gère outils, conversations et contrôles. L'utilisateur exprime son besoin sans avoir à connaître les modes, identifiants ou options. Débat, Ask, Chat et Relay gardent leurs usages et permissions propres ; aucune consultation ajoutée à une tâche simple.
- Relay : **Arrière-plan devient le défaut** quand `relay.view` est absent, sans migration. Le réglage explicite `auto` est conservé et expliqué comme **Privilégier la conversation ouverte** : Codex attaché utilise sa conversation avec ses outils et permissions habituels ; sinon, arrière-plan. Une préférence explicite reste respectée ; aucun basculement ou renvoi après refus d'envoi (Refs #246).
- JSON Relay v1 : défaut `defaults.relayView: "background"` dans l'inventaire, nouvelle valeur `modeSource: "default"` pour une reprise Codex ordinaire sans réglage. Les autres sources gardent leur sens ; les consommateurs doivent tolérer cette valeur sans l'assimiler à une réussite.
- OpenCode : lecture de la réponse structurée JSON, qualifiée avec la version 2.0.32. Les résultats vides, incomplets ou issus d'un échec restent refusés.
- Premier Relay : guide FR/EN raccourci autour d'un premier échange, de son résultat et de la suite avec le même équipier. Fiches d'essai Mac sur npm 0.21.0 et parcours débutant CoolMaster préparées ; aucun résultat utilisateur annoncé.
- Release GitHub : nom facultatif lié à la section exacte du changelog, avec retour au tag lorsqu'il est absent. Bunny reste une version stable `0.22.0`, tag `v0.22.0`.

### Fixed

- Relay (#250) : une relecture sans modification ne force plus l'arrière-plan au détriment du parcours déjà autorisé. Avant un envoi vers Codex, l'agent vérifie la cible exacte et peut poursuivre dans la conversation attachée lorsque le cadre humain suffit et qu'aucune préférence n'est enregistrée. Un arrière-plan explicite ou une exigence d'outils limités reste respecté.
- Claude déjà utilisé par une app, un terminal ou une intégration : refus clair sans deviner l'interface active ni demander sa fermeture. Pour un envoi ordinaire refusé, conservation locale du message dans un fichier `.handoff.md` marqué **NON ENVOYÉ**, sauf `--no-export`. Cette passation n'informe pas Claude et n'est jamais renvoyée automatiquement ; statuts et délivrance inchangés. Champs JSON v1 facultatifs `error.hint` et `handoff` ; parcours gelés exclus.
- Codex encore utilisé : refus en arrière-plan plus compréhensible et vérification sans envoi proposée pour la conversation ouverte, sans déduire les permissions actuelles des anciennes. Le diagnostic `check.lastPermissions` reste indicatif et daté. Un identifiant ne choisit ni le parcours ni les droits.
- Skill : validateur et lecture d'exécution acceptent les mêmes délimiteurs, BOM UTF-8 facultatif et LF/CRLF. Une ligne de cinq tirets n'est plus prise pour une clôture ; le texte restitué conserve son format. Correction issue de la revue GLM, couverte par un test croisé.

## [0.21.0] - 2026-10-29

<!-- social: Relay exchanges are easier to follow, with readable references, recent exchanges and exact message exports. OpenCode 2 and Antigravity compatibility fixes. -->

Relay devient plus facile à suivre : repères d'échange lisibles, recherche des échanges récents, copie exacte du message envoyé et ouverture explicite des conversations Codex. Cette version corrige aussi la lecture des historiques Codex segmentés, la compatibilité OpenCode 2 et les paragraphes Antigravity.

**Après mise à jour :** le skill livré a évolué. Lancez `palabre skill --sync` (ou demandez à votre assistant de le proposer), relisez et confirmez son plan, puis rechargez le skill dans votre outil IA. Les copies installées ne sont pas remplacées sans accord.

**À savoir :** OpenCode utilise son environnement habituel, plugins, MCP et permissions compris, sans lecture seule imposée. Ouvrir une conversation reste distinct d'y envoyer un message ; l'envoi vers Claude Desktop ouverte reste indisponible. Les migrations préservent les réglages personnalisés. Le [bilan de qualification](https://github.com/JuReyms/Palabre/blob/main/docs/release-0.21.0-qualification.md) précise les essais réalisés, leurs révisions et leurs limites.

### Added

- Relay : repères humains facultatifs (`--reference "PR #240" --exchange 3`), utilisables aussi pour une issue ou un sujet stable. Le chef de mission numérote les demandes ; l'équipier est invité à reprendre le même repère et à donner un résultat clair, sans répéter la direction. Aucun compteur automatique ni verdict de tâche inventé ; JSON/export v1 conservent le repère. Avertissement clarifié : un message d'agent ne vaut pas autorisation de l'utilisateur et n'accorde aucun droit supplémentaire. Fonctions gelées inchangées. Copies installées du skill : `palabre skill --sync` après accord humain, puis recharger le skill.

- Relay (#210) : l'export d'une tentative ordinaire conserve le message exact, enveloppe comprise, dans un bloc dédié ; le terminal annonce l'objet et le chemin. Accents, retours à la ligne et Markdown conservés, sans confondre la trace avec la délivrance ou tout le contexte de l'outil IA. `--no-export` et l'échec d'écriture sont signalés ; aucun champ JSON v1 ajouté ni extension de Mission/review/write gelés. Aide, guides FR/EN et skill alignés : lire le vrai bloc sur demande, jamais une reconstruction. Copies installées inchangées ; `palabre skill --sync` seulement après accord humain, puis recharger le skill.
- `palabre relay recent` (#206) : retrouver les échanges par date, objet et outil dans les exports du projet, sans sélectionner, ouvrir ou envoyer. Lecture bornée de la seule table initiale FR/EN, avertissements sur fichiers invalides et scans incomplets ; JSON v1 distinct sans chemin de fichier absolu ajouté, prompt ni réponse. Source/copie OpenCode séparées, pas de reprise directe. Config existante approuvée, aucun repli silencieux ni mutation. Aide, guides FR/EN, contrat JSON et skill alignés ; copies installées seulement après `palabre skill --sync` confirmé, puis recharger le skill.

- `palabre relay open --to codex:<uuid>` (#219, premier lot) : ouverture unique par le lanceur système, puis observation du verrou sous budget coopératif de 15 s, sans message, export ni changement de droits/config. JSON distinct `relay-open-result` v1 : lancement et attachement séparés, affichage non vérifié. Annulation/échéance ne tuent jamais Desktop et n'annulent pas une ouverture déjà lancée. Claude/OpenCode refusés ; dépannage Claude #225 séparé. Deux ouvertures Windows confirmées le 23 octobre 2026 ont révélé le faux échec Explorer code 1 ; correctif testé hors ligne puis confirmé sur une ouverture réelle (unverified/1, attached/0, cible affichée selon le propriétaire), sans généraliser à toutes les versions ni à une transition de fermé à ouvert. macOS/Linux non vérifiés. Skill livré mis à jour ; copies installées seulement après accord humain et rechargement.

- Relay : après un échange Claude en arrière-plan, la sortie texte propose la commande de la même CLI `--desktop --resume <id>` pour consulter la conversation exacte, sur demande humaine seulement, sans nouveau message. Guides fr/en et skill : « Ouvrir dans Claude » / « Ouvrir dans Codex », terminal TTY requis pour Claude, permissions de l'app à vérifier. Ouverture Claude confirmée par le propriétaire sous Windows ; macOS reste à vérifier, Linux non proposé. Dépannage de visibilité pour #193, sans envoi vers Claude ouverte ni sous-commande `relay open` (#219). JSON et transports inchangés. Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- Relay OpenCode sur copie : pilote CLI Windows 2.0.32 `--copy --to <agent>:ses_... --dir <projet>`, agent/modèle/variante et environnement habituel conservés, source jamais reprise pour l'envoi. Copie conservée même en échec, délivrance et réponse validée indépendantes des erreurs ultérieures ; aucune lecture seule imposée, aucun retry ni repli de modèle. Un essai réel de la commande sur projet fictif a réussi ; Desktop reste à qualifier (Refs #136). Aide, guides FR/EN et skill alignés ; copies installées : `palabre skill --sync` après accord humain, puis recharger le skill. Réaligné sur main après 0.20.0 : mode `copy` distinct, options de mode/vérification/suivi Codex refusées sans lancement, préférence `relay.view` sans effet sur ce pilote.

- Dernier quota Codex connu (#205) : `relay --check` (cible ouverte ou fermée) et le résultat d'un envoi ouvert exposent les fenêtres d'usage reconnues dans les événements `token_count` du dernier Mio de l'historique. JSON v1 facultatif `check.quota` ou `quota`, toujours daté en ISO UTC et indicatif ; texte fr/en en heures locales avec fuseau. Aucun réseau ni modèle, aucune estimation : forme absente/inconnue ou lecture impossible = rien affiché, sans modifier l'issue. Rien pour Claude ni après un envoi arrière-plan dans ce lot. Le skill recommande la vérification avant un lot important et un échange avec l'humain dès 80 % utilisés, sans abandon ni relance automatiques. Aide, guides fr/en, contrats JSON, skill et AGENTS.md à jour (Fixes #205). Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- Relay `--then-follow <secondes>` : en mode Codex ouvert (explicite ou auto), un seul envoi rend la réponse liée puis écoute le premier tour terminé ensuite. Référence à la fin de ligne exacte du tour corrélé, même si la suite est déjà dans la même lecture. Deux budgets explicites, chacun au plus 3600 s : `--timeout` pour la réponse, puis le délai de suivi. Le champ JSON v1 facultatif `nextTurn` et l'export séparent la suite, d'auteur non vérifié, sans autorisation déduite. La réponse primaire et sa délivrance restent conservées en cas d'échéance (`awaiting-turn`), annulation ou échec secondaire ; un échec primaire ne démarre aucun suivi. Texte progressif, JSON final unique et progression sur stderr. Aucun renvoi ni second dépôt. Exclusions : arrière-plan, Claude Code, `--new`, Mission, review, `--write`, `--check`, `--follow` (Fixes #204). Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- `palabre relay --check --to <agent>:<session>` vérifie, sans rien envoyer, ce qu'un envoi ferait : mode appliqué (arrière-plan ou dans l'app desktop), conversation ouverte ou fermée et, pour une conversation ouverte, les permissions du dernier tour connu, présentées comme indicatives. Mêmes contrôles qu'un envoi, puis arrêt : ni message, ni CLI de l'équipier lancée, ni export, ni écriture (`--trust-config` est refusé) ; sous macOS/Linux, seule la sonde du verrou lance `python3`. Nouveau statut `checked` (code 0) ; un envoi qui serait refusé donne le même refus et le même code. JSON v1 : champ facultatif `check` (`target`, `lastPermissions`, `lastPermissionsAt`). Le skill demande de vérifier ainsi avant un envoi dont le mode compte, et d'annoncer le résultat à l'humain. Aide, guides fr/en, contrats JSON, skill et AGENTS.md à jour ; copies installées : `palabre skill --sync` après accord humain, puis recharger le skill (Fixes #203).

### Changed

- Skill Palabre recentré sur le produit : coopérer, croiser les avis et décider. Relay est mis en avant ; Débat, Ask et Chat gardent leurs usages propres. « Outil », « modèle » et entrée d'agent distingués, rôles explicitement complémentaires à Débat/Ask/Chat, pas Relay. Point d'entrée allégé et références Desktop, OpenCode et fonctions gelées séparées ; exemples de reprise d'avis avec `--background` et ouverture avec configuration absolue. Budget réel de lecture et liens vérifiés sur fixtures ; aucun changement de transport ou permission. Copies installées non modifiées : `palabre skill --sync` après accord humain, puis recharger le skill.

- OpenCode en Débat, Ask et Chat, synthèses comprises : environnement habituel d'OpenCode, comme pour Relay sur copie (décision du propriétaire du 28 octobre 2026).
  - OpenCode 2 n'a plus `--pure` (absent dès 2.0.0), et Palabre n'a qualifié aucun remplaçant. L'ancien défaut `opencode run --pure` échouait avec « Unrecognized flag: --pure ».
  - Le défaut devient `opencode run`. Les plugins, serveurs MCP et permissions configurés restent actifs ; Palabre ne promet ni neutralisation ni lecture seule.
  - L'ancien défaut exact `["run", "--pure"]` est remplacé par `["run"]` à chaque chargement ; `palabre config --sync-agents` écrit désormais ce remplacement dans le fichier, même sans autre changement ; si le fichier a été modifié depuis son chargement, rien n'est écrit et la commande le signale. Des arguments personnalisés ne sont jamais modifiés ; s'ils contiennent encore `--pure`, l'erreur explique quoi faire.
  - Guides FR/EN, contrat développeur et skill alignés. Copies installées du skill : `palabre skill --sync` après accord humain, puis recharger le skill.
- Documentation : distinction explicite entre Palabre (produit) et ses quatre modes dans le README FR/EN ; `AGENTS.md` devient un point d’entrée court avec règles critiques et lectures obligatoires par domaine. Contrats détaillés conservés sous `docs/dev/`, anciennes qualifications archivées, renvois des prototypes et de la JSDoc actualisés. Tests de budget et de liens pour éviter de reconstituer un fichier monolithique ; aucune modification du comportement CLI ni des copies installées du skill.

- README FR/EN recentré sur le produit : coopérer, croiser les avis et décider. Relay est mis en avant, et Débat, Ask et Chat sont présentés pour leur usage propre : accroche globale, vocabulaire simplifié, petits schémas et premier Relay. Parcours terminal/TUI et demandes conversationnelles depuis un assistant CLI/Desktop distingués ; voix possible via l'application hôte, pas fournie par Palabre. Confidentialité mise en avant (aucune collecte ni télémétrie Palabre), parcours Ollama local et limites des outils distants précisés aussi dans les guides d'introduction. Tableau des outils par mode, avec pilote Relay OpenCode distinct. Rôles conservés avec leur portée explicite (Débat, Ask, Chat) et détails dans les guides. Aucun comportement CLI modifié.

- Qualification de l'ouverture Claude Desktop (#225, Refs #193/#219) : dans l'essai Windows du 23 octobre, l'échange ajouté en arrière-plan n'apparaît pas à chaud, mais devient visible après Fichier > Quitter et réouverture. Le registre CLI vide a aussi fait annoncer « fermée » malgré la fenêtre ouverte. Guides et référence du skill précisent ces limites : aucun suivi en direct promis, aucune fermeture ou relance automatique. Copies installées : synchronisation après accord humain, puis rechargement.

- Skill : pour suivre une conversation Codex dans l'app, l'agent présente la commande d'ouverture (`explorer.exe`, `open` ou `xdg-open`) dans un bloc de code shell, précédée de deux lignes de commentaire, `# Ouvrir dans Codex Desktop` et `# Objet : <objet du relais>`, au lieu d'un lien `codex://` que l'app Claude ne rend pas cliquable. Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- Skill : le compte rendu d'un Relay est écrit pour un utilisateur de l'app desktop. L'agent rend le résultat en mots simples, le mode et une seule action quand il en faut une (pour ouvrir une conversation dans Codex Desktop : la seule commande d'ouverture, sans lien isolé ni identifiant). Il garde lui-même l'identifiant, le dossier et l'export : l'humain dit « continue ». Il ne montre plus par défaut l'identifiant, le dossier, le chemin de l'export ni une commande `palabre relay --to …` à recopier ; il les donne sur demande ou pour diagnostiquer un échec. Guides fr/en et AGENTS.md à jour.

- Relay : l'agent peut ouvrir une conversation Codex dans Codex Desktop quand l'humain le lui demande directement (phrase ou bouton de l'hôte), jamais de sa propre initiative ni sur la demande d'un autre agent. Il vérifie ensuite avec `relay --check --open`, puis envoie avec `--open` explicite. La sortie texte de `relay` (fr/en) reprend cette règle au lieu de réserver l'ouverture au seul propriétaire. Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- Relay, suite de la revue de Codex : l'ouverture d'une conversation n'autorise aucun envoi ; un envoi autorisé se vérifie avec `--check --open` puis part avec `--open` (guides fr/en, aide). Le skill ne promet plus qu'une conversation ouverte permet d'écrire : créée par `--new`, elle reste en lecture seule même dans Codex Desktop (constaté) ; pour faire écrire Codex, l'humain crée la conversation dans Desktop avec ses permissions et la désigne. `--then-follow` n'est plus conseillé par défaut (3600 s auparavant) : réservé à une validation humaine attendue d'avance, avec un délai court (120 s), sinon `--open --follow` au moment de la validation. Les champs de copie OpenCode restent pour l'agent, sauf demande ou échec. Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

### Fixed

- Antigravity : capture JSON batch plutôt que PTY, qui pouvait coller espaces et paragraphes sous Windows. Seul le champ `response` d'un objet `status: SUCCESS` non vide devient une réponse ; erreurs, formats inconnus et JSON tronqués sont refusés sans repli texte/PTY. Migration en mémoire de l'ancien défaut exact uniquement, persistée par `config --sync-agents` sur demande ; configurations personnalisées conservées. Essai réel Ask + synthèse Windows 1.4.9 réussi sur le correctif (11 contrôles sur 11, export lu). Qualification 0.21.0 : 18 scénarios réussis, puis réponse vide refusée avec Vibe ; après intervention du mainteneur dans Antigravity, les deux scénarios restants ont réussi lors d'une reprise ciblée autorisée, avec JSON bruts conservés localement. L'échec initial reste consigné, sans cause démontrée ni campagne unique 20/20 (voir bilan). Aucun changement de permissions par le correctif. Guides FR/EN et skill alignés ; copies installées inchangées, synchronisation seulement après accord humain puis rechargement.

- Accueil TUI et assistant `palabre config` (action « synchroniser les agents ») : la synchronisation des agents détectés n'écrase plus une modification du fichier de configuration faite depuis son chargement, découverte des outils comprise. Même contrôle que `palabre config --sync-agents` : rien n'est écrit et l'avertissement l'explique ; l'accueil TUI continue avec la configuration chargée mais n'enregistre plus aucun réglage dans cette session (`/config`, `/roles`, `/agents`, commandes Ollama), jusqu'à une relance de `palabre` ; l'assistant se termine avec le code 1. Le contrôle réduit la course sans la rendre atomique. L'assistant suit désormais `--sync-agents` en entier : il écrit aussi un rafraîchissement de commande ou un ancien défaut d'arguments ; l'accueil TUI, automatique, n'écrit toujours que pour un agent ajouté ou une commande rafraîchie.
- Smoke Relay : le scénario « Claude attaché » utilise désormais un processus non interactif `stream-json`, sans aucun octet sur stdin ni réponse au dialogue de confiance. La sonde exige le PID vivant lancé par le smoke, jamais une entrée préexistante ; historique mesuré pendant le processus, sorties bornées et nettoyage vérifié en `finally`. Le TUI Codex est conservé ; démarrage non établi : diagnostic prudent et aucun envoi, sans touche de confirmation. Décisions et refus testés hors ligne ; campagne réelle réussie sur `9e4db2a` (22/22). Aucune qualification TUI/Desktop Claude ni changement du transport produit.
- Smoke réel Relay (`pnpm smoke:real-relay`) : ses appels imposent désormais `--background`. Depuis la préférence `relay.view: auto`, le scénario « conversation Codex attachée » aurait joint la conversation en mode ouvert et déposé le message censé être refusé. Ce message n'est envoyé que si une sonde refaite juste avant l'appel établit l'attachement et que le TUI tourne encore ; l'historique est comparé sur tous ses fichiers, segments Codex compris, et une mesure vide n'est jamais un historique inchangé. Les deux scripts `smoke:real-*` compilent avec `tsc --ignoreConfig`, sans quoi TypeScript 7 refusait de les construire. Décisions testées hors ligne et campagne réelle réussie sur `9e4db2a` (22/22) ; aucun changement de comportement du transport Relay.
- Relay vers Codex : une longue conversation Codex peut continuer dans plusieurs fichiers d'historique (`rollout-…-<session>_<segment>.jsonl`, observé avec Codex 0.163.0-alpha.11). PALABRE ne lisait que le premier : un envoi `--open` pouvait expirer alors que Codex avait répondu, et `--check` rendait des permissions et un quota anciens. La chaîne est désormais résolue strictement (racine unique, liens et coupures validés, jamais « le fichier le plus récent ») pour la localisation, la référence, l'attente, `--follow`, `--then-follow`, `--check`, le quota et la reprise fermée ; la fin abandonnée d'un fichier est ignorée. Chaîne cassée ou ambiguë : refus `session-not-found` qui nomme la raison, rien n'est envoyé ; historique repris avant la référence pendant l'attente, vérifié sur sa position physique et pas seulement sur un témoin : `no-valid-reply` avec diagnostic `history-rewound`, jamais de réponse devinée ; segment en cours d'écriture ou chaîne modifiée pendant une lecture : lecture non concluante (`history-rotating`), l'attente continue jusqu'à l'échéance. Aucun champ JSON v1 ajouté ; historiques d'un seul fichier inchangés. Guides FR/EN et skill : garder l'identifiant avant `_`. Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.
- Relay OpenCode `--copy` : reconnaît dans le préfixe source le rappel standard du mode Plan 2.0.32, après sélection de `plan`, sans supprimer ce contexte ni passer en Build. Texte, métadonnées et chemin Windows strictement qualifiés ; autres synthétiques et nouveaux rappels pendant le tour toujours refusés. Agent, modèle, permissions et contrôles de copie inchangés. Tests négatifs, aide, guides FR/EN et référence du skill alignés ; copies installées seulement après `palabre skill --sync` confirmé et rechargement. Refs #136.

- Revue Claude Opus 5.5 du lot UX : refuse aussi U+201A/U+201B dans les suggestions PowerShell Codex et Claude (rupture du littéral confirmée avec le parseur PowerShell 7.6.5, sans exécution). Shell attendu affiché pour Codex et documenté : PowerShell sous Windows, POSIX sous macOS/Linux. Tests et exemple OSC 8 actualisés ; aucune modification des transports Claude.

- Relay : les suggestions d'ouverture Codex passent par `palabre relay open`, sur les trois systèmes, avec l'alias et la configuration effective en chemin absolu. Ouvrir reste distinct d'envoyer ; aucune ouverture automatique, aucun changement des transports, du JSON ou de l'export. Chemins quotés sans interpolation ; suggestion omise si le chemin ne peut pas être reproduit fidèlement. Aide, guides fr/en et skill alignés. Copies installées : `palabre skill --sync` seulement après accord humain, puis recharger le skill.

- Revue Claude Opus 5.5 de #226 : l'aide Relay FR/EN mentionne le code 2 d'échec du lanceur ; le skill conserve `palabre relay open` sur les trois systèmes, sans suggérer une commande système de remplacement. Régressions documentaires testées. Les risques non vérifiés de lanceur Linux, PATH relatif et concurrence de prise du verrou sont consignés sans modification du runtime. Copies installées uniquement après accord humain, puis rechargement du skill.

- Relay `open` Windows (#226) : Explorer code 1, observé malgré deux ouvertures confirmées, devient `launcher.status: unverified` avec le code brut conservé ; la sonde du verrou continue, sans second lancement ni succès d'affichage inventé. Autres erreurs/plateformes inchangées. Tests hors ligne, aide, guides fr/en et skill alignés. Bilan des ouvertures et d'un échange Codex → Codex séparé consigné ; aucun défilement automatique promis. Copies installées uniquement après accord humain, puis rechargement du skill.

- Relay OpenCode `--copy` : reconnaît une seule notification de changement de date `core/date` d'OpenCode 2.0.32, avant l'enveloppe, sans accepter les autres messages système. Forme exacte, date et jour de semaine vérifiés ; doublons, texte ajouté, autres instructions et changements de permissions restent refusés. Cas révélé par l'essai du 22 octobre puis corrigé et vérifié hors ligne, sans nouvel appel au modèle ni nouveau champ JSON (Refs #136, #178). Aide, guides FR/EN et référence du skill alignés ; copies installées : `palabre skill --sync` après accord humain, puis recharger le skill.

- Pilote Relay OpenCode `--copy` : un dépassement de sortie conserve `output-too-large` pendant les requêtes API ou le drainage final ; une erreur HTTP ou la fermeture confirmée ne masquent plus sa cause. La réponse et sa délivrance restent conservées après une erreur tardive. Régressions de l'ordre des événements et des coupures vérifiées sans modèle après les échecs CI Linux de #178.

- Tests : le garde-fou du vrai `~/.palabre` ne fait plus échouer `pnpm test` sur une simple lecture. Sous Windows, `fs.watch` signale la mise à jour de l'heure d'accès comme un « change », y compris pour les lectures du garde-fou lui-même ; la suite échouait alors au hasard avec une empreinte identique avant et après. Sous Windows seulement, un « change » seul ne compte plus quand l'empreinte est identique, et l'empreinte finale est reprise une fois si des événements arrivent pendant sa lecture ; les deux empreintes comptent, si bien qu'une restauration entre elles n'efface pas un changement déjà vu. Ailleurs, tout « change » reste bloquant. Créations, suppressions et renommages transitoires restent détectés partout ; les limites résiduelles sous Windows sont décrites dans AGENTS.md. Tests sur dossiers fictifs, empreintes simulées pour les cas de course (lecture, fichier transitoire, « change » seul hors Windows, écriture tardive et restauration entre les deux empreintes, verdict par plateforme).

- `palabre skill` et le plan de `palabre update` n'annoncent plus « Les fichiers livrés seront remplacés » ni le dossier de sauvegarde quand aucune copie vérifiable ne diffère de la CLI : ils affichent « Rien à remplacer » (fr/en). Le comportement ne change pas : rien n'était remplacé dans ce cas. Exception conservée : quand `update` met aussi la CLI à jour, toute copie vérifiable peut être remplacée par le skill du nouveau paquet, et le plan l'annonce toujours. Test fr/en du plan affiché, avec et sans mise à jour de la CLI.

- Aide CLI : `palabre run --help` affiche maintenant son aide dédiée en français et en anglais, avec les options de lancement, leurs limites et les renvois vers Ask et Chat. L'aide générale reste courte et renvoie à cette aide ; `palabre --help` et `palabre help` conservent l'aide générale. Tests de couverture des options, d'alignement et des sorties réelles sans lancement d'agent ni export (Fixes #212).

## [0.20.0] - 2026-10-21

### Changed

- **Relay vers une conversation Codex ouverte : changement de comportement par défaut.** Jusqu'ici, sans `--open`, un relais vers une conversation Codex ouverte était refusé (`target-busy`, code 3). Avec le réglage par défaut `relay.view: auto`, il arrive désormais dans cette conversation, visible dans l'app, avec les permissions de cette conversation (y compris l'écriture si elle les a). Une conversation fermée part toujours en arrière-plan ; un état invérifiable refuse l'envoi. Pour retrouver l'ancien comportement : `palabre config --relay-view background`, lancé et confirmé au clavier par le propriétaire. Pour un avis ou une relecture qui doit rester sans modification, passer `--background` sur l'appel. Agents et intégrations : reprendre le mode affiché par PALABRE (`mode`, `modeSource`), sans le deviner (#190).

- Skill : les consignes Relay changent (mode choisi par PALABRE, `--background` pour les avis sans modification, `--follow` après une confirmation dans l'app). Copies installées : `palabre skill --sync` après accord humain, puis recharger le skill dans l'agent.

### Added

- Préférence du mode Relay (#190, lot B) : `relay.view` vaut `auto` par défaut (verrou Codex tenu : dans l'app desktop avec les permissions de la conversation ; libre : arrière-plan ; invérifiable : refus sans envoi). `background` impose l'arrière-plan, avec refus si la cible est ouverte. `--background` et `--open` choisissent un mode pour un seul appel, sans modifier le réglage ; ensemble, ils sont refusés. `--new`, Mission, review, `--write` et Claude Code restent en arrière-plan, sans élargissement de leurs permissions. Le propriétaire seul change la préférence avec `palabre config --relay-view <auto|background>` : fichier/changement affichés, configuration déjà approuvée, confirmation clavier en entrée/sortie TTY, aucun `--yes` ni `--trust-config`. `agents --json` ajoute `defaults.relayView` ; Relay JSON v1 et export ajoutent `modeSource` facultatif (`explicit`, `auto`, `setting`). Aucun repli après refus ni renvoi automatique. Pour un avis ou une relecture devant rester sans modification, le skill demande `--background`, réduction ponctuelle des droits sans modifier le réglage. Sur cible occupée, une commande de réglage n'est proposée que si la préférence est la cause du refus ; option explicite, parcours exclus et course en auto ont leurs consignes adaptées. Aide, guides fr/en, skill et AGENTS.md actualisés ; copies installées : `palabre skill --sync`, après accord humain, puis recharger le skill (Refs #190).

- `palabre relay --open --follow --to codex:<session>` suit la suite d'une conversation Codex ouverte. Quand l'équipier attend une action dans l'app (une confirmation, par exemple), la suite se joue dans un nouveau tour que l'appel Relay initial n'écoutait plus : il fallait la deviner, par exemple en surveillant GitHub. `--follow` ne dépose rien et ne lance aucun processus Codex ; sous macOS/Linux, seule la sonde du verrou lance `python3`, comme pour `--open`. Il attend le premier tour terminé après l'appel et rend sa réponse avec le nouveau statut `followed` (code 0). Cette réponse n'est liée à aucun message PALABRE et son auteur n'est pas vérifié : aucune autorisation n'en est déduite. Mêmes garde-fous que `--open` : conversation désignée, verrou tenu, lectures bornées, un seul délai. Une enveloppe PALABRE observée dans le tour donne `no-valid-reply` (`relay-turn`) ; un tour déjà commencé avant l'appel est rendu, avec une origine annoncée comme inconnue. JSON v1 : `mode: "follow"` et la valeur `followed`, deux ajouts propres à cette option. Aide, guides fr/en, skill et AGENTS.md à jour ; copies installées : `palabre skill --sync`, après accord humain (Fixes #195).

- Relay annonce où se passe chaque échange, sur une ligne « Mode » en mots simples : **arrière-plan** (sans fenêtre visible, lecture seule demandée) ou **dans l'app desktop** (conversation ouverte, avec ses permissions). En JSON, `mode` est désormais émis à chaque résultat : `background`, `open` ou `follow`. C'est un ajout facultatif du v1, absent des versions antérieures ; un consommateur qui listait les champs exacts d'une sortie sans `--open` voit ce nouveau champ. En arrière-plan, une conversation Codex créée, ou reprise et retrouvée, affiche son lien `codex://threads/<id>`, cliquable dans un terminal, et la commande pour l'ouvrir soi-même (`explorer.exe`, `open` ou `xdg-open`). Le lien n'est pas cliquable dans l'app Claude. Aucun champ de lien en JSON, et un agent n'ouvre jamais le lien lui-même. Premier lot de #190 (affichage seulement, sans changement de comportement) ; copies installées : `palabre skill --sync`, après accord humain (Refs #190).

### Fixed

- Aide CLI : les quatre modes Débat, Relay, Ask et Chat sont découvrables depuis l'aide principale, avec `palabre doctor`, un exemple Relay et les options de session essentielles regroupées. Les aides Run, Ask et Chat précisent contexte, modèles et synthèse selon leur portée réelle ; l'exemple Chat est retiré d'Ask, la mémoire bornée de Chat est expliquée sans jargon, les accents, titres et paramètres français sont harmonisés et `config --mode` inclut Chat. Les descriptions des listes d'options sont alignées dans les deux langues. Les options Relay et leurs garde-fous sont conservés. Tests fr/en de couverture des options publiques, de l'alignement, des exemples et de la sortie réelle d'aide sans effet de bord. Aucun changement de comportement ni de version ; guides et skill déjà cohérents, inchangés (Fixes #147).

- Relay `--open` : le contexte AGENTS.md réinjecté avant l'enveloppe n'empêche plus une réponse corrélée lorsque sa forme et sa métadonnée sont reconnues ; un bloc AGENTS et un bloc d'environnement au plus par tour, séparés ou regroupés, sans liaison utilisateur ni nonce. Une saisie concurrente de forme `user.text` reste `no-valid-reply`, avec `user-input-during-turn` et invitation à vérifier la conversation avant tout renvoi. Aucun droit ni auteur n'en est déduit. Lot partiel : la réponse liée à une question reste ambiguë, sa forme réelle n'ayant pas été observée localement ; aucun champ `humanInput` n'est émis (Refs #146). Copies installées : `palabre skill --sync`, après accord humain.

## [0.19.0] - 2026-10-21

### Added

- Skill lié à la CLI : `palabre skill --install codex|claude` installe le skill embarqué ; `palabre skill --sync` rafraîchit les copies détectées sans réseau après affichage du plan et confirmation. `doctor` compare tous les fichiers livrés, fins de ligne normalisées, et donne l'action exacte. `palabre update` inclut les copies dans sa confirmation unique et utilise le skill du paquet nouvellement installé ; sauvegardes horodatées hors des dossiers de skills, jonctions et ajouts privés conservés. Les aperçus restent sans effet de bord ; les agents attendent l'accord humain avant de changer leurs instructions. Une copie non vérifiable reste affichée et intacte sans bloquer la CLI ni les autres copies ; sans copie différente, aucun accord inutile n'est demandé. Un échec du skill après installation réussie distingue les deux résultats et propose `palabre skill --sync`. Recharger le skill ou reprendre la conversation après rafraîchissement (Refs #179, #176, #191).

- `palabre doctor` prévient sous Windows, avant tout Relay, quand aucun `pwsh.exe` natif n'est disponible et que les `pwsh.exe` prioritaires sont des alias PowerShell du Microsoft Store confirmés : Codex peut alors échouer à démarrer ses commandes, ce que PALABRE ne signalait jusqu'ici qu'après l'échange, dans `readAccess`. Le contrôle réutilise la détection d'alias d'exécution déjà en place, n'exécute pas `pwsh` et ne modifie ni configuration, ni PATH, ni permissions ; il distingue l'absence de tout PowerShell régulier du repli appliqué au seul processus enfant Codex, et nomme ce repli. Avertissement seulement, jamais une erreur : la machine reste utilisable et l'agent lit souvent malgré le refus. Muet hors Windows, sans CLI Codex détectée, quand un vrai `pwsh.exe` reste disponible ou quand l'alias n'est pas confirmé (Refs #171, #128). Guides fr/en et skill actualisés, avec la commande winget qui installe réellement le `.msi` (`--installer-type wix`, vérifié avec winget 1.29.380 ; `--installer-type msi` ne correspond à aucun installeur et `--source winget` seul pose le paquet MSIX) ; la copie installée du skill se rafraîchit avec `palabre skill --sync`, après accord humain.

### Changed

- Doctor : guide d'arrivée sur une machine, actions dans l'ordre : approbation de la configuration (vérifiée avant toute sonde d'agent ou URL configurée ; non approuvée, code 1 et commande `--trust-config` à lancer par le propriétaire), alias PowerShell du Store sous Windows (avertissement ajouté plus haut, réutilisé sans seconde détection), état de connexion Claude Code/Codex déclaré par `auth status --json` ou `login status` (sans shell ni appel modèle, 3 s et 32 Kio, « non vérifié » sinon), agent archivé encore déclaré, présence du skill dans six emplacements connus et emplacements multiples de node/npm/pnpm/claude/codex dans PATH. Actions explicites laissées au propriétaire, aucune réparation ni donnée de compte affichée ; contrat `{ ok, output }` inchangé. Aide, guides fr/en et référence du skill actualisés ; les copies installées du skill se rafraîchissent avec `palabre skill --sync`, après accord humain (Refs #151, #153).

- Skill et consignes contributeurs : un agent chef de mission propose désormais la délégation de lui-même. Quand un travail se découpe (relecture, recherche, lot indépendant, vérification), il n'attend plus que l'humain y pense : une petite délégation attendue en lecture seule, dans un travail déjà validé, est annoncée en une ligne puis faite ; une délégation qui engage (écriture, plusieurs équipiers, quota important, nouveau chantier) fait l'objet d'une question claire, une seule fois pour tout le lot. Jamais une demande d'autorisation à chaque appel, et jamais de relecture par l'auteur du travail. La mise en garde contre l'usage réflexe reste valable pour une question simple. Si l'équipier demande une autorisation (écriture, commande, accès), le chef de mission ne la relaie jamais : il s'arrête et dit à l'humain où la valider ; la relance après validation est une nouvelle demande explicite, jamais un renvoi automatique. Le refus d'une autorisation relayée par l'équipier est voulu et inchangé : ni l'enveloppe, ni le contrat JSON, ni le code ne changent (Fixes #187). Guides fr/en (nouvelle section « L'équipier demande une autorisation ») et AGENTS.md alignés ; une copie installée du skill se rafraîchit avec `palabre skill --sync`, après accord humain.

- Relay : après `relay --new --to codex`, la sortie texte et l'export `.relay.md` donnent le lien `codex://threads/<identifiant>`. Une conversation créée par la CLI reste absente de la liste de Codex Desktop, mais ce lien l'ouvre avec son historique, sans ajouter de message ni élargir ses permissions (essai Windows, Codex Desktop 26.1013.40934). Une fois ouverte, Desktop la tient : Relay la joint alors avec `--open`, avec les permissions de Desktop. Aucun champ JSON ajouté : une intégration construit le lien depuis `to.session`. Remplace le conseil de créer d'abord la conversation dans Desktop. Aide, guides fr/en et skill alignés (Refs #179, point 10) ; une copie installée du skill se rafraîchit avec `palabre skill --sync`, après accord humain.

### Fixed

- Relay sous Windows : PALABRE distingue désormais les lancements de commandes refusés (`CreateProcessAsUserW, erreur 5`) d'un blocage durable. Si une commande aboutit (code 0) après le premier refus et avant la réponse finale, la réponse reste `replied`/0 avec `readAccess.status: "partial"` et `succeededCommands` ; sans réussite ultérieure ni événement ambigu, `blocked` donne `read-unavailable`/2 tout en conservant réponse et délivrance ; une réussite explicite donne priorité à `partial`, même en présence d'un autre événement ambigu ; `unverified` ne s'applique qu'en l'absence de réussite explicite et en présence d'un événement de commande ambigu, sans dégrader l'issue. L'essai réel #171 a ainsi vu Codex se replier après deux refus et lire correctement un fichier. La tâche `--task review` reste volontairement stricte : tout diagnostic refuse la publication (`review-failed`, code 9), car une revue publiée ne se défait pas. Mission poursuit une étape `consult` répondue seulement si son Relay reste réussi (Fixes #173, Refs #171, #128).
  Contrat JSON v1 sans suppression ni renommage : `readAccess.status` accepte `partial` et `unverified`, et `succeededCommands` est ajouté seulement pour `partial`. Les consommateurs doivent tolérer les valeurs d'énumération et ignorer les champs optionnels inconnus. Aide, guides fr/en et skill actualisés ; la copie installée du skill se rafraîchit avec `palabre skill --sync`, après accord humain.

- Codex sous Windows : le contournement de l'alias PowerShell Store (#128, 0.18.0) ne s'appliquait pas quand l'alias se trouve dans le dossier du paquet (`WindowsApps\Microsoft.PowerShell_<éditeur>\pwsh.exe`), emplacement créé par une mise à jour winget ou Store et réellement lancé par Codex dans l'essai #171. Cet emplacement est désormais reconnu, toujours après confirmation AppExecLink, et un second alias confirmé qui passe ensuite en tête est écarté à son tour ; un alias suivant non confirmé laisse l'environnement inchangé. `palabre doctor` en bénéficie. Aucun changement de permission, de sandbox ni de PATH global (Refs #128, #171). Guides fr/en, skill et consignes contributeurs actualisés ; la copie installée du skill se rafraîchit avec `palabre skill --sync`, après accord humain.

## [0.18.0] - 2026-10-20

### Fixed

- Relay vers Codex sous macOS/Linux : le verrou consultatif est désormais éprouvé par `flock(LOCK_EX | LOCK_NB)` via un appel `python3` borné, sans shell ni lecture du contenu. Un verrou tenu distingue la cible ouverte (`target-busy` sans `--open`, dépôt autorisé avec `--open`) d'un verrou libre ; Python absent, timeout ou erreur ambiguë reste `target-state-unknown`, sans dépôt. Windows est inchangé, la CI couvre maintenant macOS et la matrice réelle sous macOS 26.6.1 valide les quatre combinaisons cible ouverte/fermée avec/sans `--open` (Fixes #180). Aide, guides fr/en, skill et consignes contributeurs actualisés ; la copie installée du skill doit être mise à jour manuellement.

- Adapters CLI : lorsqu'un agent termine avec un code non nul et un stderr vide, le message `non-zero-exit` affiche désormais un extrait nettoyé et borné de stdout pour rendre notamment les erreurs d'authentification actionnables. stdout reste un diagnostic, jamais une réponse ni une source de reclassification automatique (Refs #179, point 11). Aide, guides fr/en, skill et consignes contributeurs actualisés ; la copie installée du skill doit être mise à jour manuellement.

- Tests : chaque processus dispose d'un dossier personnel temporaire et le vrai `~/.palabre` est surveillé avant/après la suite, sous Windows et Linux. Les tests ne doivent plus y ajouter d'approbations. `palabre config --prune-trust` permet à l'utilisateur de retirer les approbations de fichiers disparus, avec aperçu `--dry-run`, confirmation au clavier et sauvegarde horodatée ; aucun nettoyage automatique (Fixes #156). Aide, guides fr/en, skill et consignes contributeurs actualisés ; la copie installée du skill doit être mise à jour manuellement.

- Relay, Mission et review vers Codex sous Windows : un alias PowerShell Store confirmé est écarté du seul processus enfant lorsqu'un PowerShell natif reste disponible. La lecture seule et les réglages utilisateur restent inchangés ; les autres alias du dossier écarté sont indisponibles à cet enfant (Refs #128). Aide, guides fr/en et skill actualisés ; la copie installée du skill n'est pas mise à jour automatiquement.


### Added
- Guide « Changer de machine » fr/en : préserver le travail d'un ancien clone, inventorier sans modification, remettre les outils à niveau, réapprouver localement la configuration, réinstaller le skill et démarrer un nouvel équipier Relay. Données locales et limites actuelles de doctor explicitées, liens depuis Installation et Premier Relay ; aucune nouvelle commande produit (Refs #151).
- Identité visible : le skill demande `Palabre <mode> : <objet>` pour les tâches de l'hôte ; la CLI pose le nom logique `palabre <commande>` et un titre temporaire de terminal avec le mode, hors sorties JSON/NDJSON ou redirigées. Le nom d'exécutable Windows peut rester `node.exe` et la restauration dépend de l'hôte. Aide, guide fr/en et AGENTS.md alignés (Refs #162). La copie installée du skill doit être mise à jour manuellement.
- Documentation : guide « Premier Relay » fr/en centré sur les tâches confiées par votre agent, les trois configurations et le sens des échanges, avec glossaire, parcours `--new --write`, lien vers la récupération du travail et ancres vérifiées avec le moteur Markdown du site. README et skill alignés : avis/relecture, `--open` ou accord ponctuel selon la cible et les permissions, identifiant conservé pour la suite (Refs #150). Une copie installée du skill doit être mise à jour manuellement.
- Relay : `--new --write` prépare une tâche Codex sous Windows, avec accord humain ponctuel `approve-write`, exécution unique `run-write`, worktree Git séparé conservé et préflight de confinement avant modèle. Le JSON et l'export conservent fichiers/diff Git et commandes observées avec codes/sorties ; aucun succès de test déduit de la prose. Claude Windows natif refuse ce parcours. Aide, guide fr/en et skill actualisés (Refs #150) ; une copie installée du skill n'est pas mise à jour automatiquement.
- Relay : `--new --to <agent>` crée une conversation Claude Code ou Codex persistante en lecture seule ; `--dir` choisit son dossier. L'identifiant reste dans `to.session` en JSON et dans l'export même si le premier tour échoue ; la sortie texte ajoute une commande de continuation prête à copier (Refs #149, #150). Le parcours création puis reprise a été validé sous macOS 26.6.1 avec conservation du contexte (#179).

### Changed
- Releases : un tag de préversion doit correspondre exactement à `package.json`, publie npm sous le dist-tag `next` et crée une GitHub prerelease qui ne devient pas Latest. Le site et Bluesky restent sur la dernière version stable jusqu'au tag final.
- Documentation : le guide « Changer de machine » fr/en intègre les neuf constats de l'essai réel : approbation avant Relay, assistant de configuration, PowerShell 7 hors Store, références Git après squash, dépendances pnpm, `node-pty`, choix des agents pour le skill et doublons npm/pnpm (Refs #151, #171).
- Relay : méthode de travail et gabarits demande/réponse dans le skill pour réduire coordination et quotas tout en gardant les preuves et la relecture indépendante. Enveloppes classiques et `--open` : avertissement FR/EN clarifié, titre `###`, séparateurs autour de l'objet et du corps intact et partie agent `####`. Guides fr/en et consignes contributeurs alignés ; aucun nouveau champ JSON ni analyse des réponses. La copie installée du skill doit être mise à jour manuellement (Fixes #168).
- Relay, direction B : communication entre conversations précises et choix du chef de mission Claude Code ou Codex. README, Premier Relay et guide fr/en expliquent le parcours Codex desktop vers Claude fermée sous Windows, avec une autorisation de l'hôte par commande, sans droit permanent. `--write` devient un parcours documentaire expérimental et gelé, hors défaut et uniquement sur demande humaine explicite ; Mission et `--task review` sont gelés, conservés sans extension, correctifs de sécurité seulement. Aide et skill alignés ; aucune fonctionnalité supprimée ni code Relay modifié. Pendant un tour reçu par Relay, les questions vont dans la réponse finale (#146). Les copies installées du skill sont à mettre à jour manuellement (Refs #150).
- Relay en écriture : guides fr/en et skill expliquent comment relire, intégrer et ranger le worktree, avec validation humaine distincte avant commit/push/fusion. Les tableaux documentent les trois refus `write-*` et l'aide précise la langue des commandes d'accord ; messages d'écriture centralisés (Refs #150, #161). Une copie installée du skill nécessite une mise à jour manuelle.
- Documentation : le README et le guide Relay disent clairement le sens des échanges (Claude Code et Codex dans les deux sens en arrière-plan ; vers une conversation déjà ouverte, seul Codex peut recevoir la tâche, sous Windows, macOS ou Linux). Le README ne présente plus Relay comme « lecture seule » en général, mais décrit ses deux façons de travailler.
- Relay : `--from` devient facultatif et accepte un nom d'agent seul ; sans expéditeur, l'en-tête indique le terminal, toujours sans autorisation transmise (Refs #145). Aide, guides fr/en et skill synchronisés ; une copie installée du skill n'est pas mise à jour automatiquement. Une option `--from` ou `--dir` vide donne une consigne précise, sans appel ; le test Claude compare tous les arguments de création à la reprise privée de `--resume <id>` (Refs #152).
- Documentation : le menu « Utilisation » du site suit les quatre modes (Débat, Relay, Ask, Chat), et la page Relay s'intitule « Mode Relay », comme les autres modes. Les guides de cette section passent à des préfixes à deux chiffres, et la synchronisation supprime aussi les anciens fichiers à deux chiffres.

## [0.17.0] - 2026-10-17

<!-- social: New Relay mode: your agents cooperate and hand off to each other. You are no longer the go-between, but the decision-maker. -->

### Added

- Relay ajoute un en-tête compact `📧 PALABRE Relay` avec expéditeur, destinataire et avertissement avant le contenu ; la provenance détaillée et le nonce passent en bas. `--subject` fournit un objet facultatif (une ligne, 200 caractères), repris dans le JSON v1 et l'export. Mission utilise le même format avec son id et son étape. En-tête et pied suivent la langue ; les 64 Kio couvrent l'enveloppe de coordination entière, sans réduire la borne séparée du contexte PR (#126). Aide, guides FR/EN et skill alignés ; les copies installées du skill doivent être mises à jour manuellement.

- `palabre mission` v2.0 : un chef de mission fixe avec l'humain un cadre en lecture seule, puis appelle son équipier une seule fois par étape explicite. Création, `step`, `status`, `stop`, budgets de tentatives/durée, délai configurable, état local reprenable, export `.mission.md` et `--json` ; consultation et tâche `review` Relay existante. Aucun code délégué, changement de chef de mission, renvoi automatique ou release ; une délivrance incertaine bloque la suite (#115). Les copies installées du skill doivent être mises à jour manuellement.

- `palabre relay allow-repo proprietaire/depot` (ou `'proprietaire/*'`) autorise la tâche review après confirmation au clavier, sur la configuration locale ou globale ; le refus `task-not-allowed` fournit la commande dans `remedy` et guide l'agent vers le terminal visible du propriétaire (#118).
- `allow-repo` exige une configuration déjà approuvée et refuse sans écriture en code 8 si le propriétaire répond non. `palabre config --config <fichier> --trust-config` permet désormais au propriétaire d'approuver aussi une configuration globale, après l'avoir relue ; allow-repo n'approuve que le contenu exact qu'il a écrit (#118).
- `palabre relay` transmet un message à une conversation Codex ou Claude Code fermée et renvoie sa réponse en un seul appel : reprise en lecture seule renforcée, refus si la conversation est ouverte ou son état invérifiable, statut de délivrance sans renvoi automatique, sortie `--json` v1 et export `.relay.md`.
- `palabre relay --open` (pilote, Codex sous Windows) dépose un message dans une conversation Codex ouverte, dans le TUI ou dans Codex desktop, par `codex queue`, puis rend sa réponse corrélée au bon tour. La conversation doit être ouverte (`target-not-open` sinon, sans dépôt) ; elle répond avec ses propres outils et permissions, sans garantie de lecture seule. Un seul délai couvre préparation, dépôt et attente ; un message déposé peut être traité plus tard, sans renvoi automatique. L'historique n'est jamais lu en entier. Le relay vers une conversation Claude Code ouverte reste à faire (#96).

### Changed

- Guide 0.17.0, lot C : configuration, référence CLI, contrats JSON/NDJSON, dépannage et fonctionnalités disponibles FR/EN corrigés contre le code ; la feuille de route reprend les cinq priorités validées par le propriétaire (Refs #131).

- Guide 0.17.0, lot B : Débat, Ask, Chat, TUI, contexte, exports et agents FR/EN alignés sur les formats de synthèse, les limites de fichiers, les défauts et les capacités réelles des adapters (Refs #131).

- Guide 0.17.0, lot A : prise en main et Relay FR/EN alignés sur les quatre modes, Mission en option, confiance des configurations, périmètre Windows de `--open`, revue autorisée et diagnostics réellement exposés (Refs #131).

- README (fr et en) préparé pour la 0.17.0 : Relay est présenté comme nouveau, sans la mention « après la 0.16.0 », avec la coopération entre agents et le rôle de décideur de l'humain ; la note précise que `--open` vise une conversation Codex ouverte, sous Windows pour l'instant ; Mission apparaît en une phrase comme option de Relay, et non comme un mode (#121).

- Le pied des messages Relay et Mission est renommé « 🤖 Message pour l’agent » / « 🤖 Message for the agent », dans les messages, l’aide, les guides et le skill. Les copies installées du skill restent à rafraîchir manuellement.

- Relay et Mission séparent l'avertissement ℹ️ de l'en-tête, avant le contenu, et regroupent provenance, nonce et consigne unique de réponse dans « 🤖 Message pour l'agent ». Échappement Markdown limité pour garder tirets, points et parenthèses lisibles ; cadre Mission traduit sur deux lignes sans JSON. Permissions, limites de taille et corrélation inchangées (#132). Aide, guides FR/EN et skill mis à jour ; les copies installées du skill doivent être rafraîchies manuellement.

- Les consignes d'autorisation sont disponibles dans l'aide, les erreurs et le skill. **Une copie déjà installée du skill n'est pas mise à jour automatiquement** : recopier `skills/palabre` dans son emplacement d'installation après la mise à jour.
- Le README est réorganisé pour tous les niveaux : un tableau « Quel mode pour quoi ? » par ordre d'utilité (Débat, Relay, Ask, Chat), l'installation, le fonctionnement (contexte, synthèses finales du Débat et de l'Ask, arrêt anticipé, exports, sessions) et les six rôles expliqués avec des combinaisons conseillées (#121).
- Le skill `palabre` aide désormais l'agent à choisir entre Chat, Débat, Ask et Relay. Il couvre le pilotage de Chat par le flux NDJSON, distingue checkpoints Palabre et reprise d'une conversation externe, et documente l'installation pour Claude Code et Codex ainsi que la découverte dans les sessions neuves et reprises (#99).

### Fixed

- Relay `--open` reconnaît la limite structurée Codex du tour corrélé (`usage-limit`, code 2), au lieu de `cli-failure`. Reprise CLI dans le message, le champ optionnel `retryAfter` du JSON v1 et l’export ; aucune date ni aucun fuseau déduits d’une heure seule. Mission conserve le diagnostic et se met en pause sur une limite connue, sans renvoi automatique (#41, point 3 seulement). Aide, guides FR/EN et skill mis à jour ; rafraîchir manuellement les copies installées du skill.

- Relay et Mission signalent l'erreur Windows/Codex `CreateProcessAsUserW failed: 5` au démarrage des commandes de lecture (`read-unavailable`/2), sans perdre réponse, identité ou délivrance. Mission se met en pause ; la tâche review refuse toute publication GitHub (`review-failed`/9, `not-attempted`). Les messages nomment l'alias Microsoft Store comme cause probable à vérifier et renvoient au dépannage ; l'export traduit « Accès en lecture ». Aucun réglage validé pour imposer PowerShell natif à ce parcours Codex 0.163.0, aucun changement de sandbox ni renvoi automatique (#128). Aide, guides FR/EN et skill mis à jour ; les copies déjà installées du skill doivent être rafraîchies manuellement.

- La synchronisation des agents à l'accueil TUI et avec `palabre config --sync-agents` conserve les commandes configurées avec un chemin absolu (POSIX, Windows ou UNC), même si une autre installation est détectée ou si le chemin est introuvable. Les noms simples et chemins relatifs continuent d'être synchronisés (#117). Les copies déjà installées du skill nécessitent une mise à jour manuelle.
- `doctor` et la disponibilité des agents/presets vérifient le fichier du chemin absolu configuré, sans lancer la CLI et sans présenter une autre installation du PATH comme valide (#117).
- Chat ne se ferme plus sur une ligne vide : la conversation continue et `/end` exporte tous les échanges (#101).
- En NDJSON, une erreur d'agent pendant Chat émet désormais un événement `error` (`phase: "chat"`), puis un seul `done` avec le chemin de l'export partiel, ou `null` si cet export échoue. Une annulation pendant l'attente d'un message termine aussi le flux, avec le code 130 (#101).
- Une consultation Chat annonce le rôle effectif de l'agent consulté, rôle temporaire `--role-a` compris (#101).
- `--dry-run` est refusé explicitement en Chat, avant tout appel d'agent ou export, au lieu d'être ignoré (#101).
- Avec le mode Chat, par défaut ou via `--mode chat`, le raccourci `palabre -s "Sujet"` et le sujet positionnel ouvrent Chat comme `palabre run`, au lieu d'échouer sur « mode inconnu ». Un preset en mode Chat est refusé avec un message explicite au lieu d'être ignoré (#104).
- Dans la TUI, une saisie vide ou composée d'espaces ne quitte plus la conversation Chat sans export : elle est ignorée. L'indicateur d'une consultation affiche le rôle effectif de l'agent, rôle temporaire `--role-a` compris (#103).
- Sous Windows, les CLIs installées par npm (Codex, OpenCode…) sont lancées directement, via Node et le script du paquet ou via l'exécutable du paquet, au lieu de leur shim PowerShell : les accents de stdin, les guillemets des arguments JSON et l'argument `-` sont préservés. Les shims d'une autre forme (shim modifié) restent lancés par PowerShell (#98).
- Sous Windows, les CLIs installées par pnpm, en paquet global ou par `pnpm link --global`, sont aussi lancées directement via Node et le script du paquet, avec le même `NODE_PATH` que leur shim, dans le même ordre : accents, guillemets et argument `-` sont préservés. Un shim pnpm modifié, ou dont le script n'est pas un fichier `.js`, `.cjs` ou `.mjs`, reste lancé par PowerShell. Relay reste limité à la forme npm (#109).

## [0.16.0] - 2026-08-31

<!-- social: A calmer, more consistent TUI, clearer recovery guidance, and hardened adapters and local config handling. -->

### Added

- Les erreurs d'agent peuvent désormais indiquer un délai de reprise structuré (`retryAfter`), y compris dans les événements NDJSON destinés aux intégrations.

### Changed

- Les écrans TUI, leur fil d'Ariane, leurs cartes et le composer partagent une navigation et une présentation cohérentes ; l'accueil met plus clairement en avant la session, les commandes essentielles et l'ajout de contexte.
- Les guides français et anglais décrivent les comportements actuels des agents, de la configuration, du contexte et des contrats d'intégration.

### Fixed

- Les écritures de configuration, la confiance associée et les lancements d'agents locaux sont plus robustes, notamment face aux shims Windows, aux sorties et aux erreurs d'adapters variables.
- Les diagnostics Ollama, le scan de contexte, les exports et les événements NDJSON conservent leurs limites et leurs messages utiles dans davantage de cas limites.

## [0.15.0] - 2026-08-30

<!-- social: Resumable Debate and Ask sessions with atomic checkpoints, safe continuation, and explicit checkpoint management. -->

### Added

- `--checkpoint` conserve explicitement un état machine versionné et atomique sous `.palabre/sessions/`, avant le premier appel, après chaque réponse complète et à la fin d'une session Débat ou Ask.
- `palabre resume <session-id>` reprend explicitement le prochain tour, les réponses Ask restantes ou la synthèse, après validation stricte de la configuration, du contexte et confirmation utilisateur.
- `palabre sessions` liste les checkpoints récents, y compris les entrées invalides, et `palabre sessions delete <session-id>` supprime uniquement le checkpoint explicitement confirmé.

## [0.14.0] - 2026-08-30

<!-- social: A redesigned /new flow for Chat, Debate, and Ask, a clearer TUI home, and faster, more reliable slash-command navigation. -->

### Added

- `/new` propose un parcours guidé commun à Chat, Débat et Ask, avec choix des agents, récapitulatif de session, lancement immédiat ou personnalisation des options avancées.
- Le composer affiche une liste contextuelle et documentée dès la saisie de `/`, navigable avec les flèches, `Tab` ou `→`, sans dupliquer les alias d'une même commande.
- `palabre history --json --limit <1-100>` permet aux intégrations de borner explicitement le nombre d'exports retournés.

### Changed

- L'accueil TUI résume la session active dans une carte compacte, met en avant les raccourcis essentiels et signale seulement les agents requis qui sont indisponibles.
- Les commandes proposées sont ordonnées selon le parcours utilisateur, masquent le mode déjà actif et se réduisent à la navigation essentielle dans les vues informatives.
- Les guides français et anglais documentent le nouvel accueil, le picker contextuel et la composition guidée d'une session.

### Fixed

- La navigation dans les listes TUI ne duplique plus leur rendu après l'utilisation des flèches et annule les rafraîchissements différés lors de la validation d'une commande.
- Le focus revient correctement au composer après une vue secondaire ou un retour avec `Ctrl+C`.
- Les diagnostics Codex privilégient l'erreur JSON terminale utile au lieu du bruit de prompt ou de démarrage MCP.
- Le dry-run reflète les rôles temporaires réellement appliqués à la session.

### Removed

- Gemini n'est plus généré, détecté ni proposé comme agent connu ou preset actif ; les anciennes configurations peuvent encore le conserver comme CLI personnalisée, tandis qu'Antigravity reste l'intégration Google de référence.

## [0.13.0] - 2026-07-21

### Added

- Ajoute un protocole stdin JSON v1 pour piloter Chat depuis une intégration avec `chat-send`, `chat-consult`, `chat-use`, `chat-agents` et `chat-end`.
- Émet le message utilisateur avant l'appel agent afin que les clients puissent l'afficher immédiatement pendant la réflexion.

### Changed

- Conserve les commandes texte historiques de Chat pour le terminal tout en réservant le protocole structuré aux intégrations.

## [0.12.0] - 2026-07-20

<!-- social: Stateless Chat joins Debate and Ask, with agent consultations, resilient exports, NDJSON integration events, dry-run previews, and diagnostic provenance. -->

### Added

- Le mode Chat stateless permet de converser avec un agent, d'en consulter un autre avec `/consult`, de changer d'interlocuteur avec `/use` et d'exporter la session en `.chat.md`.
- Le renderer NDJSON v1 expose les événements Chat nécessaires aux intégrations sans modifier le sens des contrats Debate et Ask.
- `--dry-run` fournit un aperçu structuré de l'exécution sans lancer les agents.
- Les exports `.debate.md`, `.ask.md` et `.chat.md` indiquent désormais la version du CLI et la provenance déclarée par une intégration. Merci à [@ccoelhofize](https://github.com/ccoelhofize) pour le diagnostic détaillé et la proposition dans [#30](https://github.com/JuReyms/Palabre/issues/30).

### Changed

- L'accueil et la configuration TUI traitent Chat comme un mode de session officiel, avec un agent actif unique et des overrides temporaires correctement isolés.

### Fixed

- Le compositeur Chat conserve un lecteur partagé, accepte les collages multilignes et ne perd plus la saisie après plusieurs navigations TUI.
- Une consultation affiche désormais l'identité réelle de l'agent consulté pendant la connexion et la réflexion.
- Les conversations terminées par `/end` ou interrompues par une erreur inscrivent leur cause de fin ; une erreur conserve automatiquement une transcription partielle.
- Les processus agents Node/Python reçoivent un environnement UTF-8 cohérent afin d'éviter les réponses corrompues sous Windows.

## [0.11.2] - 2026-07-11

### Changed

- Les posts Bluesky de release annoncent explicitement `Palabre CLI vX.Y.Z` pour les distinguer des releases de l'extension VS Code.
- Le README met en avant l'extension VS Code avec un badge Marketplace statique et une section dédiée en anglais/français.
- Le README présente plus clairement `palabre` comme l'expérience TUI principale, avec les exemples CLI relégués à l'usage scriptable.

### Fixed

- Les titres Markdown collés dans les sorties PTY d'Antigravity sont séparés avant le rendu et l''export, afin de préserver la structure des synthèses.

## [0.11.1] - 2026-07-10

### Fixed

- Les shims PowerShell npm/pnpm utilisent un hôte résolu sous `System32` quand le processus appelant possède un PATH réduit, notamment depuis VS Code.

## [0.11.0] - 2026-07-10

### Added

- Rôles de session : `--role-a`, `--role-b` et `--ask-role` appliquent des rôles temporaires sans modifier la configuration. `palabre agent-role <agent> <role>` actualise explicitement le rôle durable pour un agent.
- Le contrat v1 `palabre agents --json` expose désormais `roles`, le catalogue canonique utilisable par les intégrations.

### Changed

- Les configurations Codex historiques sont migrées en mémoire vers le mode `exec` lecture seule actuel lors du chargement.

### Fixed

- Sous Windows, les alias Codex de `WindowsApps` ne sont plus préférés au shim PowerShell npm/pnpm, ce qui évite les erreurs `spawn EPERM`.
- Les sorties CLI encodées en Windows-1252 sont décodées correctement lorsque UTF-8 est invalide, notamment pour Mistral Vibe.

## [0.10.2] - 2026-07-07

<!-- social: Safer local configs, hardened Windows agent launches, bounded Ollama responses, and protected terminal output. -->

### Changed

- Les configs projet implicites exigent désormais une approbation liée à leur chemin et à leur empreinte ; les configs générées par Palabre sont approuvées automatiquement.
- Les agents Claude, OpenCode et Vibe générés par défaut utilisent des capacités de lecture plus contraintes, et les prompts identifient explicitement le contexte et les transcripts comme données non fiables.
- La résolution des exécutables Windows est centralisée et réutilise les binaires natifs ou les shims PowerShell sûrs pour les prompts transmis en argument.

### Fixed

- Les adapters CLI et PTY refusent les lancements Windows susceptibles de réinterpréter un prompt ou un modèle via `cmd.exe`, sans casser Vibe lorsqu'un shim PowerShell est disponible.
- Les réponses Ollama et la discovery `/api/tags` sont bornées avant parsing ; les erreurs JSON, limites de taille et noms de modèles sont classés et assainis de façon cohérente.
- Les sorties agents, erreurs distantes, métadonnées d'historique et diagnostics `doctor` ne peuvent plus injecter de séquences de contrôle dans le terminal.
- Les caractères UTF-8 produits par les agents CLI restent intacts lorsqu'ils sont répartis sur plusieurs blocs `stdout` ou `stderr`.
- `palabre doctor` peut examiner une config projet non approuvée sans contacter les URLs Ollama qu'elle déclare.

## [0.10.1] - 2026-07-02

<!-- social: Smoother TUI navigation, a clearer guided setup, and useful next actions after every session. -->

### Changed

- L'assistant `/new` adopte le design du TUI avec un en-tête, des indications plus lisibles et un choix de mode encadré.
- Le logo de l'accueil utilise un violet légèrement plus sombre.
- Le panneau de fin de session présente désormais `/retry`, `/new`, `/history`, `/config`, `/help` et la commande permettant de basculer vers l'autre mode.
- Les guides d'installation documentent npm, pnpm, Yarn et Bun, ainsi que l'absence d'installation officielle via `pip` ou `curl`.

### Fixed

- Un premier `Ctrl+C` depuis `/help`, `/history`, `/update` ou le composer revient à l'accueil ; un second `Ctrl+C` rapide ferme toujours la TUI.
- L'annulation de `/new` depuis la TUI revient à l'accueil au lieu de fermer Palabre.

## [0.10.0] - 2026-07-02

<!-- social: A redesigned TUI, inline context from the composer, localized adapter errors, and safer Antigravity quota detection. -->

### Added

- Le composer de l'accueil TUI accepte `--context <chemins...>` et `--files <chemins...>` à la fin du sujet, puis confirme les fichiers injectés dans l'en-tête de session.

### Changed

- Le rendu TUI adopte un design unifié avec logo d'accueil, écrans spécialisés, cadres cohérents, couleurs sémantiques et blocs de conversation alignés à gauche.
- Le renderer TUI historique est découpé en modules dédiés au thème, aux écrans, aux prompts et aux événements de session.
- Les messages des adapters et de `palabre config --ollama-models` utilisent désormais les dictionnaires FR/EN.
- Les duplications de l'orchestrateur, des adapters et du point d'entrée CLI sont factorisées sans modifier les contrats publics.

### Fixed

- L'adapter PTY classe les diagnostics autonomes de quota Antigravity en `usage-limit`, y compris avec un exit code 0, sans confondre une réponse normale qui explique les rate limits.
- Le repli `PALABRE_ASCII=1` utilise uniquement des glyphes ASCII, y compris pour le marqueur de succès.

## [0.9.1] - 2026-07-01

<!-- social: A cleaner CLI architecture with centralized summary resolution and stronger regression coverage. -->

### Changed

- Le point d'entrée CLI délègue maintenant les commandes leaf, la résolution des options de session et le contrôleur TUI à des modules dédiés, sans modifier les contrats publics.
- L'agent de synthèse est résolu une seule fois à la frontière CLI puis transmis comme option obligatoire aux renderers et à l'orchestrateur.
- La résolution des options de débat et du mode Ask dispose désormais de tests directs couvrant les priorités entre flags, presets et defaults.

## [0.9.0] - 2026-07-01

<!-- social: Remote Ollama support, agent availability for integrations, and smoother TUI update and configuration flows. -->

### Added

- `palabre agents --json` expose un contrat v1 pour les intégrations avec les agents configurés actifs, leur disponibilité locale et la sélection Ask par défaut ; les agents retirés comme Gemini restent exclus même s'ils existent dans une ancienne config.
- Ollama distant : `--ollama-url`, `OLLAMA_HOST` et `palabre config --ollama-url` permettent de surcharger ou de persister l'adresse du serveur, avec normalisation et validation des URL.
- Configuration TUI : `/ollama-url <url|default>` modifie l'adresse de tous les agents Ollama sans éditer le JSON.
- Accueil TUI : vérification de la dernière version npm à chaque ouverture, avertissement non bloquant et commande `/update` affichant les instructions adaptées.

### Fixed

- Discovery, presets et doctor évaluent chaque agent Ollama avec son propre serveur et ses propres modèles, au lieu de réutiliser la détection de `ollama-local`.

## [0.8.1] - 2026-06-19

### Added

- Premier lancement TUI : `palabre` crée maintenant la configuration globale si aucune config n'existe, puis ouvre directement l'accueil.
- Accueil TUI : synchronisation prudente des agents connus détectés à chaque ouverture, avec ajout des agents manquants et rafraîchissement des commandes connues.
- Configuration TUI : `/ollama`, `/ollama-model <model>` et `/ollama-sync` permettent de consulter et changer le modèle `ollama-local` sans quitter Palabre.
- TUI : `/history` affiche les derniers exports Markdown, avec liens fichier/dossier quand le terminal les supporte.
- TUI : `/home` ramène à l'accueil depuis les vues secondaires et après une session.

### Changed

- `palabre config --sync-agents` persiste aussi les rafraîchissements de commandes connues même lorsqu'aucun nouvel agent n'est ajouté.
- Les guides et l'aide CLI recommandent désormais `palabre` comme entrée de première utilisation, avec `palabre init` réservé au setup explicite ou local.
- Les cartes TUI de session, de fin de session, d'historique et d'aide utilisent un rendu plus homogène et gardent le header Palabre.
- Les synthèses exposent le rôle runtime `summarizer`, même si l'agent configuré possède un autre rôle par défaut.
- Vibe n'utilise plus le mode `plan` par défaut pour éviter des réponses mal adaptées à Palabre.

### Fixed

- Adapters CLI et PTY : un exit code non nul est maintenant rejeté même si l'agent a écrit une sortie partielle.
- Adapter Ollama : la progression de `--pull-models` est écrite sur stderr afin de préserver stdout pour le NDJSON.
- `--context` : les chemins absents ou inaccessibles produisent un warning au lieu d'interrompre la session.
- Parser CLI : `--agents` et `palabre config --ask-agents` conservent toutes les valeurs afin que la validation métier signale correctement le dépassement de 4 agents.
- Débat TUI : les defaults Ask ne contaminent plus le lancement d'un débat.
- Windows : les arguments des agents CLI sont quotés plus strictement quand ils passent par le shell.
- TUI : les messages d'erreur et d'arrêt anticipé sont centrés comme les autres cartes runtime.

## [0.8.0] - 2026-06-17

### Added

- Mode `ask` : plusieurs agents peuvent répondre indépendamment au même sujet avant une synthèse comparative fidèle.
- Interface TUI-first : `palabre` ouvre un accueil interactif avec composer, mode courant, agents, rôles, synthèse, dossier courant et version.
- Configuration TUI native : `/config` permet de régler les agents, rôles, synthèse, tours, mode et interface sans sortir de Palabre.
- Commandes TUI `/agents` et `/roles` avec vue d'aide/wizard quand elles sont lancées sans arguments, et commande rapide quand les valeurs sont fournies directement.
- Affichage des agents disponibles dans la vue `/config`.
- Options CLI `--tui`, `--terminal` et `defaults.interface` pour choisir l'interface par défaut.

### Changed

- Les sessions interactives utilisent la TUI par défaut quand stdout est un terminal.
- Les rôles deviennent plus visibles dans l'accueil, la config et les exports TUI.
- `Ctrl+C` dans les wizards TUI remonte d'un niveau comme `/back`, et un double `Ctrl+C` quitte directement.
- `palabre update` affiche aussi une commande pnpm avec la version npm exacte quand elle est disponible, afin de contourner les cas ou `palabre@latest` reste temporairement sur une ancienne version avec les politiques de securite pnpm recentes.

### Fixed

- Le rendu TUI evite les doublons d'export Markdown en fin de session.
- Les réponses et synthèses TUI utilisent une largeur plus cohérente et des séparateurs colorés par agent.

## [0.7.0] - 2026-06-10

### Added

- Configuration Ollama : `palabre config --ollama-models --json` expose le modele configure, sa disponibilite et les modeles installes pour les integrations.
- Configuration Ollama : `palabre config --set-ollama-model <model>` valide un modele installe puis met a jour l'agent `ollama-local`.
- Configuration Ollama : `palabre config --sync-ollama-model` remplace le modele Ollama configure quand il a disparu et qu'un autre modele installe est disponible.
- Doctor affiche la version du CLI Palabre et signale quand une mise a jour semble disponible.

### Changed

- `palabre config --sync-agents` rafraichit aussi les commandes des agents connus deja presents dans la config quand la detection locale trouve un meilleur executable.
- `palabre presets --json` tient compte du modele Ollama configure absent, afin que les integrations masquent les presets Ollama non utilisables.

### Fixed

- Annulation : `SIGINT` / `SIGTERM` interrompent maintenant les appels adapters en cours et terminent avec le code `130`.
- Adapter CLI/PTTY/Ollama : les annulations sont propagees via `AbortSignal`, ce qui evite qu'un debat continue apres une demande d'arret.

## [0.6.4] - 2026-06-09

### Fixed

- Adapter CLI : les erreurs de modele non supporte sont maintenant classees `unsupported-model` meme quand la CLI termine avec une sortie vide et l'erreur uniquement sur stderr, au lieu d'apparaitre comme un `empty-output` deroutant.
- Suggestions d'erreur : `unsupported-model` conseille aussi de mettre a jour la CLI de l'agent, en plus de verifier le modele, l'abonnement ou les flags `--model-*`.
- Discovery : Antigravity est detecte via `agy` ou `antigravity`, afin que `doctor`, `presets --json`, la generation de config et les integrations consomment la meme source de verite CLI.

## [0.6.3] - 2026-06-09

### Fixed

- Prompts agents : `--language fr|en` ajoute maintenant une consigne explicite de langue de reponse dans le debat et la synthese, pour reduire les syntheses qui basculent ponctuellement dans l'autre langue avec de vraies CLIs IA.
- Parser CLI : un flag booleen (`--plain`, `--no-summary`, `--no-early-stop`, `--json`, `--show-prompt`, `--pull-models`, ...) n'avale plus l'argument positionnel suivant. `palabre --plain codex-claude "sujet"` conserve desormais le preset au lieu de le perdre.
- Arret anticipe du debat : les phrases d'accord suivent la langue d'interface. Ajout de motifs anglais cibles pour que `--language en` puisse declencher l'arret sur accord clair.
- Message systeme par defaut des agents Ollama localise selon la langue d'interface au lieu d'etre fige en francais.
- `palabre doctor` reconnait desormais les commandes d'agent en `.ps1` (normalisation de nom de commande alignee sur le reste du code).
- Erreur actionnable si la config chargee est structurellement invalide (racine non-objet, bloc `agents` absent ou vide), au lieu d'un echec opaque pendant le debat.

### Changed

- Refactor interne : extraction du parseur d'arguments dans `src/args.ts` avec une table centrale d'arite des flags (`boolean` / `single` / `multi`), couverte par des tests dedies (`tests/cli-args.test.ts`).
- Refactor interne : registre d'agents centralise (`src/agentRegistry.ts`) qui unifie la normalisation de nom de commande, le mapping commande -> decouverte et la liste des agents detectes, jusqu'ici duplique dans `index.ts`, `presets.ts`, `doctor.ts`, `new.ts` et `config.ts`. Ajouter un agent CLI connu se fait desormais en un seul endroit.
- Refactor interne : utilitaires d'adapter partages (`src/adapters/cli-shared.ts`, `src/exec.ts`) pour `withModelArgs`, les constantes de timeout/taille de sortie et la resolution d'extensions executables, jusqu'ici dupliques entre `cli.ts`, `cli-pty.ts` et `discovery.ts`.

## [0.6.2] - 2026-06-08

### Fixed

- Nettoyage des sorties parasites `taskkill` Windows dans l'adapter CLI, notamment le bruit localise francais/mojibake que Codex peut emettre apres l'arret de process enfants.

### Added

- Ajout de `pnpm smoke:real-presets`, un smoke test de release qui lance de vrais debats sur les presets prioritaires disponibles et verifie le flux agent -> NDJSON -> export Markdown.

## [0.6.1] - 2026-05-31

### Changed

- Mise a jour de maintenance CLI et documentation associee.

## [0.6.0] - 2026-05-21

### Added

- Contrats d'integration stabilises pour l'extension VS Code : renderer NDJSON v1, `palabre presets --json`, `palabre context scan --json`, erreurs structurees et exports partiels.
- Support des workflows de contexte et des presets exposes dynamiquement aux integrations.
