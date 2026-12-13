# Comparaison entre le diagramme UML décrit en début de projet (metamodel.puml) et celui généré par langium via l'ast (ast.puml)

## Concepts en commun
Dans **Game**, la définition des joueurs est similaire car on voit bien que 'blue' et 'yellow' doivent être renseignés tandis que 'red' et 'green' sont optionnels. Le critère de victoire est définie de manière similaire sans pour autant faire appel à une enum dans ast.puml. Les classes **Emplacement**, **Action**, **Deplacement**, **Tuile**, **TuileEntry** et **Forme** de la tuile sont similaires.

## Concepts manquants dans ast.puml
Nous avions différenciés **Game** et **Plateau** dans notre version originale. Ce n'est pas le cas dans ast.puml : la définition du plateau est noyée dans la définition de la partie de jeu.
Les contraintes font appel à l'énumération **Contrainte** dans notre version metamodel.puml, tot comme les actions autorisées font appel à **ActionType**. Dans ast.puml, de simple de string sont utlisées. De plus, il ne semble pas possible de combiner la contrainte de coin et de couleur dans ast.puml, ce qui est dommage pour envisager de nouvelles variations de notre famille de jeu.
Au niveau des cardinalités, ast.puml rend possible la définit de 0 tuile avec "0..*" dans **Game**. Or nous voulons qu'il y ait au moins une tuile à définir pour qu'un partie soit jouable.


## Classes servant uniquement à la syntaxe
Nos enumérations n'ont qu'un sens sémantique dans notre metamodel, une simple string peut les remplacer.


## Modifications de la grammaire suite à l'observation de ast.puml
Dans ast.puml, une classe **Orientation** est crée alors que nous utilisons un tableau d'entier pour indiquer le 4 sens de rotation d'une pièce, dans la classe **Pose**. Cette classe **Orientation** est utilisée dans **Tuile** de ast.puml pour indiquer nativement qu'une tuile a une orientation par défaut, ce que nous n'avons pas fait dans metamodel.puml.
Les types d'agrégation (<>---), au lieu d'une relation simple (<---), utilisées dans **Emplacement** de ast.puml sont une bonne idée pour signifier qu'un emplacement doit être décrit dans **Pose** et **Déplacement**.

TODO en groupe

## Validation des examples/ ?
TODO en groupe
