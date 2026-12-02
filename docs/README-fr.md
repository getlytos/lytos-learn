# Lytos Learn — Construire une Todo API avec Lytos

> Apprendre la méthode Lytos en pratiquant. Cloner ce repo, suivre les étapes, construire des features — guidé par l'IA.

**[Qu'est-ce que Lytos ?](https://lytos.org/fr/)** · **[Installer le CLI](https://www.npmjs.com/package/lytos-cli)**

---

## Ce que vous allez apprendre

Ceci est un petit projet d'API todo pré-configuré avec Lytos. Des issues sont prêtes dans le board. Certaines sont terminées, d'autres en cours, d'autres en attente. Votre mission : reprendre là où le projet s'est arrêté et construire des features en utilisant le workflow Lytos.

À la fin, vous saurez :
- **Voir le board** — `lyt board`
- **Inspecter une issue** — `lyt show ISS-0006`
- **Démarrer une issue** — `lyt start ISS-0002`
- **Fermer une issue** — `lyt close ISS-0002`
- **Valider le projet** — `lyt lint` et `lyt doctor`
- **Créer de nouvelles issues** avec votre IA

---

## Prérequis

- **Node.js 22+** installé
- **Un outil IA** — Claude Code, Cursor, Codex, ou n'importe quel LLM
- **5 minutes** — c'est tout ce qu'il faut

---

## Étape 0 — Installation

```bash
# Installer le CLI
npm install -g lytos-cli

# Cloner ce projet
git clone https://github.com/getlytos/lytos-learn.git
cd lytos-learn

# Vérifier que ça fonctionne
npm start
# → Todo API running on http://localhost:3000
```

Tester l'API :
```bash
curl http://localhost:3000/todos
```

Arrêter le serveur (Ctrl+C) et passer à la suite.

---

## Étape 1 — Voir le board

```bash
lyt board
```

C'est le tableau de bord du projet. Des issues dans chaque statut — icebox, backlog, sprint, in progress, review, done. C'est comme ça que Lytos suit le travail.

Remarquez les flèches de dépendance : ISS-0009 dépend de ISS-0004, qui dépend de ISS-0002. On ne peut pas commencer ISS-0009 avant que ISS-0002 soit terminée.

---

## Étape 2 — Inspecter une issue en cours

```bash
lyt show ISS-0006
```

ISS-0006 est en cours avec 2 items sur 4 cochés. La barre de progression affiche 50%. C'est comme ça qu'on suit l'avancement de chaque issue.

Essayez aussi :
```bash
lyt show
```

Ça affiche **toutes** les issues en cours avec leur progression. Dans un vrai projet en équipe, c'est comme ça qu'on voit ce sur quoi chacun travaille.

---

## Étape 3 — Démarrer votre première issue

Prenez ISS-0002 (toggle un todo done/undone) — c'est simple et sans dépendance :

```bash
lyt start ISS-0002
```

Observez ce qui se passe :
- L'issue est déplacée de `1-backlog/` vers `3-in-progress/`
- Une branche git `feat/ISS-0002-toggle-todo` est créée
- Le board est regénéré

Lancez `lyt board` à nouveau pour voir le changement.

---

## Étape 4 — Construire la feature avec l'IA

Ouvrez votre outil IA (Claude Code, Cursor, Codex) et dites :

> "Lis .lytos/manifest.md et l'issue dans .lytos/issue-board/3-in-progress/ISS-0002-toggle-todo.md. Ensuite implémente-la."

L'IA va :
1. Lire le manifest du projet (comprend le projet)
2. Lire l'issue (sait quoi construire)
3. Lire les rules (connaît les critères de qualité)
4. Implémenter la feature en suivant la checklist

Quand c'est fait, vérifiez :
```bash
npm test
lyt show ISS-0002
```

---

## Étape 5 — Fermer l'issue

Quand tous les items de la checklist sont faits et que les tests passent :

```bash
lyt close ISS-0002
```

L'issue passe en `5-done/`, le board se met à jour, et vous êtes prêt pour la suivante.

Lancez `lyt board` pour voir votre progression.

---

## Étape 6 — Vérifier la santé du projet

```bash
lyt lint
lyt doctor
```

`lyt lint` valide la structure `.lytos/` et ne doit signaler aucune erreur. `lyt doctor` va plus loin — vérifie les liens cassés, la memory obsolète, les skills manquants, et donne un score de santé.

Sur un clone neuf, `lyt doctor` avertit que le réglage git `merge.lytos-issue.driver` est absent : les réglages git ne font pas partie d'un clone. Ce pilote fusionne automatiquement les fichiers d'issue quand deux branches modifient le même. Pour faire disparaître l'avertissement, lancez la commande que `lyt doctor` affiche.

---

## Étape 7 — Créer votre propre issue

C'est le vrai test. Dites à votre IA :

> "Je veux ajouter [votre idée] à l'API todo. Crée une issue pour ça."

L'IA devrait créer un fichier d'issue correctement formaté avec du frontmatter, une checklist, et une definition of done. Relisez-la, démarrez-la avec `lyt start`, construisez-la, fermez-la avec `lyt close`.

ISS-0005 dans le backlog a quelques idées si vous avez besoin d'inspiration.

---

## Et ensuite ?

Vous venez de vivre le workflow Lytos complet. Pour l'utiliser sur votre propre projet :

```bash
cd votre-projet
lyt init
```

- **[Documentation complète](https://lytos.org/fr/)** — la méthode en détail
- **[La méthode](https://github.com/getlytos/lytos-method)** — les 5 piliers, 9 skills, rules
- **[Le CLI](https://github.com/getlytos/lytos-cli)** — toutes les commandes

---

## Structure du projet

```
lytos-learn/
├── src/
│   ├── server.js          # L'API todo
│   └── server.test.js     # Tests
├── .lytos/
│   ├── manifest.md        # Constitution du projet
│   ├── LYTOS.md           # La méthode elle-même
│   ├── memory/            # Savoir accumulé
│   ├── rules/             # Critères de qualité
│   ├── skills/            # Comment faire chaque type de tâche
│   └── issue-board/       # Kanban board avec des vraies issues
│       ├── BOARD.md       # Généré par `lyt board`, non versionné
│       ├── 0-icebox/      # Idées pour plus tard
│       ├── 1-backlog/     # Prêtes à démarrer
│       ├── 2-sprint/      # Committées pour ce sprint
│       ├── 3-in-progress/ # En cours
│       ├── 4-review/      # En revue
│       └── 5-done/        # Terminées
└── package.json
```

---

> *"La meilleure façon d'apprendre une méthode, c'est de l'utiliser sur un vrai projet."*
