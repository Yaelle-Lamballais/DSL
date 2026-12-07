grammar UBlock

// -------LES JOUEUR.EUSES------------------------
entry Game: 
    'Blue:' bluePlayer=STRING
    'Yellow:' yellowPlayer=STRING
    ('Red:' redPlayer=STRING)?
    ('Green:' greenPlayer=STRING)?
    'Taille:' taille=Taille
    'Forme:' forme=FormePlateau
    tuiles=Les_Tuiles
    tuile+=Tuile+
    'contrainte' coin?='coin'? couleur?='couleur'?
    'action' action+=('Pose' | 'Deplacement' | 'PoseDeplacement')+
    'win' 'by' win=('blocked' | 'nbpoints');

// Le nombre de joueurs (si utilisé ailleurs)
terminal NbJoueur: /[2-4]/; // est ce vraiment utile ?

// -----LE PLATEAU-------------------------------
FormePlateau returns string: 'Carré' | 'Hexagone';
terminal Taille: /[2-9][0-9]?/;


// On définit Case comme un identifiant (ex: A1, B2) que le compilateur validera.
terminal Case: /[a-zA-Z][0-9]+/;

// -------LES TUILLES------------------------------
// Orientation : 0: normal, 1: 90 droite, 2: 180, 3: 90 gauche
// ne pas définir dans la grammaire mais dans le programme pour avoir plus de variabilité

// Tuile : nb dispo, forme, orientation
Les_Tuiles:
    'tuiles' '{' entries+=TuileEntry+ '}';
    
TuileEntry:
  count=INT 'x' tuile=[Tuile:ID];

Tuile:
  'tuile' name=ID ':' (orientation=Orientation)? forme=Forme;

Orientation returns string: '0' | '1' | '2' | '3';

Forme returns string: 'un' | 'deux' | 'trois' | 'quatre' |  'l' | 'L' | 'carre' | 'Z' | 'T';


// Une tuile peut recouvrir plusieurs cases
Emplacement: 'Emplacement' '{' emplacement+=Case+ '}';

// ---- L'ACTION----------
Action: Pose | Deplacement;

Pose: 
    tuile=Tuile 'at' dest=Emplacement ('in' orientation=Orientation)?;

Deplacement: 
    tuile=Tuile 'from' src=Emplacement 'to' dest=Emplacement;

// ----- LES CONTRAINTES ------
// CONTRAINTES Variante Léna (pt de variation): les couleurs (à spécifier dans la grammaire et prog)
// CONTRAINTES communes : ne pas poser une tuile sur une case déjà pleine (on met ça dans le compilateur qui sera commun)
// CONTRAINTES Variante Yaëlle (pt de variation): les coins (à spécifier dans la grammaire et prog)

// ---- LA FIN----------
// Le joueur qui gagne est le dernier qui peut poser : 'blocked'
// nombre de points à la fin quand tout le monde est bloqué : 1 pt = 1 case occupée : 'nbpoints'
// properties : la taille du tableau impact la longueur de la partie

// ---- TERMINAUX STANDARDS----------
hidden terminal WS: /\s+/;
terminal INT: /[0-9]+/;
terminal ID: /[_a-zA-Z][\w_]*/;
terminal STRING: /"[^"]*"/;
hidden terminal ML_COMMENT: /\/\*[\s\S]*?\*\//;
hidden terminal SL_COMMENT: /\/\/[^\n\r]*/;
