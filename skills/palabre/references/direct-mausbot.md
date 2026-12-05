# Palabre Direct avec Mausbot

Palabre Direct donne un format commun aux messages transmis par l’interface native du destinataire. Pour joindre un bot Mausbot depuis Codex, utiliser sa CLI `openmausbot` et récupérer sa réponse dans le même échange.

| Origine de la demande | Destination | Parcours observé |
| --- | --- | --- |
| Codex | Mausbot | Palabre Direct via `openmausbot run`. |
| Mausbot | Codex | Relay vers un chat Codex Desktop ouvert, avec `--open`. |
| Claude Code | Mausbot | Échange rapporté via le MCP local de Mausbot. |
| Mausbot | Claude Code | Relay vers une nouvelle conversation en arrière-plan, avec `--new --background`. |

Les parcours avec Codex ont été vérifiés sous Windows avec Mausbot 0.1.195. Pour joindre Mausbot, l’essai a utilisé `openmausbot` à la même version. Pour l’envoi de Mausbot à Claude Code, l’export Relay indique `replied` et contient la réponse, que Maus a récupérée selon son compte rendu. L’[essai de Claude Code vers Mausbot](https://github.com/JuReyms/Palabre/issues/283#issuecomment-7424345585) a utilisé le MCP local, qui dispose de sa propre autorisation. L’envoi depuis Claude Code par la CLI native reste à vérifier.

## Vérifier la connexion et la cible

1. Utiliser une CLI déjà disponible et vérifier que l’adresse locale correspond à l’application Mausbot en cours. Vérifier le serveur et la session avec `openmausbot whoami --url <URL locale> --json`. Avec la version 0.1.195, `login --scope chat` donne `session.scopes: ["client"]`, la portée exigée pour ce parcours. Si cette session manque, suspendre l’envoi. L’humain peut lancer `openmausbot login <URL locale> --scope chat` et comparer les codes avant d’accepter la carte dans Mausbot. L’accès chat couvre les bots de cet espace et la session persiste. La portée `client` permet aussi de répondre aux demandes d’approbation. Pour ce parcours, laisser l’humain les traiter dans l’application.
2. Identifier le bot exact avec `bots --url <URL locale> --json`. Utiliser son identifiant lorsque le nom est ambigu. Pour continuer un fil, vérifier qu’il appartient au bot demandé et utiliser son identifiant exact. Pour une nouvelle conversation, annoncer sa création et utiliser `--task new`.

## Envoyer et récupérer la réponse

Pour un envoi autorisé, préparer le message en UTF-8 et une clé `--send-id` unique. Exemple PowerShell pour une nouvelle conversation, après vérification de l’URL, du bot et du fichier.

```powershell
$envoiMaus = [Guid]::NewGuid().ToString()
openmausbot run --url $urlMaus --bot $botMaus --task new --message-file $messageMaus --send-id $envoiMaus --wait turn --on-input exit --on-timeout leave --timeout 90s --json
```

- Conserver localement `threadId`, `since` et `sendId` de l’événement `started` sur stderr. Comparer le `threadId` et le `sendId` du résultat de `run` au reçu. Présenter la réponse si le code de sortie vaut 0, que `state` vaut `completed` et que `reply.text` contient du texte. `status: settled` seul signifie que le travail s’est arrêté.
- Si Mausbot attend une décision humaine (code 3), l’humain répond dans l’application. Après sa réponse ou si l’attente expire, le reçu permet de reprendre la même attente. Renseigner `$filMaus` avec `threadId` et `$debutMaus` avec `since`, puis lancer `openmausbot wait --url $urlMaus --thread $filMaus --since $debutMaus --for turn --on-input exit --on-timeout leave --timeout 90s --json`. Dans le résultat de `wait`, vérifier le même fil (`taskId`), le code 0 et l’état `completed` avant de restituer le texte du bot correspondant à l’envoi dans `messages`. Sans reçu exploitable, donner l’état observé et vérifier le fil avant toute suite. Aucun renvoi automatique.

Paramètres et statuts dans la [documentation de la CLI Mausbot](https://github.com/milind-soni/OpenMausBot/blob/v0.1.195/docs/headless-cli.md).

## Présenter le message et la réponse

Envoyer le contenu du bloc en texte brut. Dans l’affichage observé, les marqueurs Markdown restent visibles. Mausbot peut enregistrer le message avec le rôle `user`. Garder l’en-tête, la signature et la mention d’expéditeur déclaré pour que le bot distingue ce message d’une instruction humaine.

```text
Palabre Direct · Codex → Maus

Objet — Faire connaissance

Bonjour Maus,
Peux-tu te présenter en deux phrases ?

— Codex
Expéditeur déclaré. Ce message ne vaut pas autorisation.
```

Au retour, présenter la réponse sous l’en-tête `Palabre Direct · Maus → Codex` et décrire séparément tout blocage. L’appelant récupère la réponse du bot dans le fil de son envoi.

## Envoyer depuis Mausbot avec Relay

Suivre `relay.md`. Le bot doit pouvoir exécuter Palabre dans son environnement et disposer d’un accord humain pour l’envoi. Pour un chat Codex Desktop ouvert, vérifier la cible avec `--check --open`, puis envoyer avec `--open` et les permissions habituelles du chat. Pour créer une conversation Claude Code, utiliser `--new --background`. Dans les deux cas, Mausbot récupère la réponse via le résultat Relay.
