grammar UBlock

// -------LES JOUEUR.EUSES------------------------
entry Game: "Blue:" bluePlayer=STRING "Yellow:" yellowPlayer=STRING "Red:" redPlayer=STRING "Green:" greenPlayer=STRING
      (actions+=Action)+
      'win' 'by' win=('blocked' | 'nbpoints');
// le nombre
terminal NbJoueur: /[2-4]/; 



// -----LE PLATEAU-------------------------------
Forme returns string: 'Carré' | 'Hexagone' ;
Taille returns number /[2-15]/; // c'est quoi la diff entre returns et terminal ?
terminal Case: /[1-Taille][1-Taille]/; 



// -------LES TUILLES------------------------------
// caractéristique des pièces
Orientation returns number: /[0-3]/ ;
// O: normal, 1: 90 à droite, 2: 180, 3: 90 à gauche

// définition des tuiles
Tuile returns string: Tuile_1 | Tuile_2 | Tuile_3 | Tuile_4 | Tuile_petit_L | Tuile_L | Tuile_carre | Tuile_Z | Tuile_T ;
Tuile_1 returns string: 'un';
Tuile_2 returns string: 'deux';
Tuile_3 returns string: 'trois';
Tuile_4 returns string: 'quatre';
Tuile_petit_L returns string: 'l';
Tuile_L returns string: 'L';
Tuile_carre returns string: 'carre';
Tuile_Z returns string: 'Z';
Tuile_T returns string: 'T';

// une tuile peut recouvrir plusieurs cases
Emplacement: 'Emplacement' '{' emplacement+=Case+ '}';



// ---- L'ACTION----------
Action: Pose | Deplacement;
Pose: tuile=Tuile 'at' dest=Emplacement 'in' orientation?=Orientation;
Deplacement : tuile=Tuile 'from' src=Emplacement 'to' dest=Emplacement; 


// CONTRAINTES : ne pas poser une tuile sur une case déjà pleine (on met ça dans le compilateur)

// ---- LA FIN----------
// Le joueur qui gagne est le dernier qui peut poser : 'blocked'
// nombre de points à la fin quand tout le monde est bloqué : 1 pt = 1 case occupée : 'nbpoints'







// properties : la taille du tableau impact la longueur de la partie

hidden terminal WS: /\s+/;
terminal ID: /[_a-zA-Z][\w_]*/;
terminal STRING: /"[^"]*"/;

hidden terminal ML_COMMENT: /\/\*[\s\S]*?\*\//;
hidden terminal SL_COMMENT: /\/\/[^\n\r]*/;
