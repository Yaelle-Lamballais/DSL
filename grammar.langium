grammar UBlock

// -------LES JOUEUR.EUSES------------------------
entry Game: 
    'Blue:' bluePlayer=STRING
    'Yellow:' yellowPlayer=STRING
    ('Red:' redPlayer=STRING)?
    ('Green:' greenPlayer=STRING)?
    'Taille:' taille=Taille
    'Forme:' forme=Forme
    (actions+=Action)+
    'win' 'by' win=('blocked' | 'nbpoints');

// Le nombre de joueurs (si utilisé ailleurs)
terminal NbJoueur: /[2-4]/; // est ce vraiment utile ?

// -----LE PLATEAU-------------------------------
Forme returns string: 'Carré' | 'Hexagone';
terminal Taille: /[2-9][0-9]?/;

// On définit Case comme un identifiant (ex: A1, B2) que le compilateur validera.
terminal Case: /[a-zA-Z][0-9]+/;

// -------LES TUILLES------------------------------
// Orientation : 0: normal, 1: 90 droite, 2: 180, 3: 90 gauche
terminal Orientation: /[0-3]/;

// Définition des tuiles
Tuile returns string: 
    'un' | 'deux' | 'trois' | 'quatre' | 
    'l' | 'L' | 'carre' | 'Z' | 'T';

// Une tuile peut recouvrir plusieurs cases
Emplacement: 'Emplacement' '{' emplacement+=Case+ '}';

// ---- L'ACTION----------
Action: Pose | Deplacement;

Pose: 
    tuile=Tuile 'at' dest=Emplacement ('in' orientation=Orientation)?;

Deplacement: 
    tuile=Tuile 'from' src=Emplacement 'to' dest=Emplacement;

// ---- TERMINAUX STANDARDS----------
hidden terminal WS: /\s+/;
terminal ID: /[_a-zA-Z][\w_]*/;
terminal STRING: /"[^"]*"/;
hidden terminal ML_COMMENT: /\/\*[\s\S]*?\*\//;
hidden terminal SL_COMMENT: /\/\/[^\n\r]*/;
