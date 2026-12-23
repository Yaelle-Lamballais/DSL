# DSL

Notre groupe est composé de Léna BEUST, Jeanne BILLON, Yaëlle LAMBALLAIS et Visaki NITHIANANTHAM.
Nous avons choisi de nous pencher sur la famille des jeux de bloquage, et plus précisément les jeux consistant à poser des tuiles sur un plateau, en empêchant l'adversaire de poser les siennes. La taille et la forme du plateau peuvent varier, comme celles des tuiles. Notre jeu s'appelle **UBlock**.


- **exemples de jeux** : 
	- col : https://ludii.games/details.php?keyword=Col
	- amazon : https://ludii.games/details.php?keyword=Amazons
	- domineering : https://ludii.games/details.php?keyword=Domineering
	- blocus

Pour l'instant, on garde la grammaire telle qu'elle est (même imparfaite) et on avance.


> [!IMPORTANT] 
> **TODO**
> - TP1 : **docs/domain-analysis.md** - "les concepts de vos jeux et leurs variantes, d’après vos sources ; comment Ludii les décrit, et ce que vous en retenez ou non ; ce que votre DSL couvrira,ce qu’il laissera de côté, et pourquoi."
> - TP1 : **docs/state-of-the-art.md** - "comparez au moins 5 références : langages de
description de jeux (Lud, GDL, RBG, ZRF de Zillions of Games, les variantes de Fairy-Stockfish…), rendu et jeu en TypeScript/JavaScript, IA et solveurs, formats et protocoles (PGN, FEN, UCI, SGF, GTP…), dont au moins 2 formats ou protocoles. Concluez en une demi-page : en quoi votre DSL se distingue-t-il de l’existant ?"/examples');
> - TP1 : **docs/VARIABILITY.md** - "décrivez l’espace de variantes : ce qui varie, les contraintes entre ces variations, des configurations nommées (presets). Faites au moins aussi bien que Ludii, avec au moins 2 variantes que Ludii ne propose pas. Quand une variation est-elle fixée : à l’écriture du programme, au lancement d’une partie, en cours de partie ? C’est un choix technique, qui vous revient ; une variation fixée tard peut, elle aussi, changer les règles. Estimez le nombre de configurations, et lesquelles sont assez petites pour être résolues. Illustrez par 2–3 scénarios d’usage."
> - TP2 : **docs/COVERAGE.md** - "un tableau règle → programmes qui l’utilisent. Une règle que rien n’utilise est à supprimer, ou elle signale un programme manquant."
> - TP2 : **docs/SYNTAX.md** - "une à deux pages : apprendre votre DSL àexamples/invalid  quelqu’un qui connaît vos jeux mais pas votre langage. Du plus simple au plus riche, chaque construction illustrée par un extrait qui passe dans le playground. Testez-le : donnez-le à un autre groupe, ou à un LLM, avec la description d’une variante. Le programme obtenu passe-t-il ? Notez le résultat à la fin du tutoriel."
> - TP4 : **exo3** La variante Domineering est faite (plateau carré, pièces en formes de dominos à orientation unique et deux joueurs). Il faut faire blockus, amazon et une 5e variante avant le rendu du projet. Dans `packages\cli\src\generator.ts`, la page web est décrite (mais à surement adaptée pour les variantes en restant générale), c'est dans `packages\cli\web\game.js` que l'on décrit les propriétées générales de notre famille de jeux. Puis dans `examples\example_domineering\programme.ublock`, on explicite les propriétés du jeu domineering. Il y a aussi `packages\cli\web\style.css` pour le css.



> [!NOTE] 
> **TODO À LA FIN**
> - revoir les UML (celui de base VS le généré) avec la grammaire

> [!TIP]
> **TP3** : pour lancer une génération d'un fichier .ublock à partir de la grammaire. Au préalable, il faut avoir écrit le fichier XXXXX.ublock qui définit les paramètres d'une partie (nb de joueur·euse·s, forme plateau...). Suite à ça, le fichier generated/XXXXX.js est créé. Le mot 'generate' peut être remplacé par 'ast' pour générer l'ast de XXXXX.ublock
> ``` 
> npm run langium:generate
> npm run build
> node packages/cli/bin/cli.js generate examples/XXXXXX.ublock```




> [!NOTE]
> lien playground : https://blog.mathieuacher.com/langium-playground/


> [!NOTE]
> pour récupérer ce qu'il y a sur la main sur une branche distante :
>  ```
>  git switch (ou checkout?) ma_branche_distante
> git fetch origin
> git rebase origin/main
> git push -f origin ma_branche_distante
>  ```
