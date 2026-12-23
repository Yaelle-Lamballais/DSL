import type { Game, Tuile } from 'u-block-language';
import { expandToString, toString, expandToNode } from 'langium/generate';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { extractDestinationAndName } from './util.js';


export function generateJavaScript(model: Game, filePath: string, destination: string | undefined): string {
    const data = extractDestinationAndName(filePath, destination);
    const generatedFilePath = `${path.join(data.destination, data.name)}.js`;

    /*
    const fileNode = expandToNode`
        "use strict";

        ${joinToNode(model.greetings, greeting => `console.log('Hello, ${greeting.person.ref?.name}!');`, { appendNewLineIfNotEmpty: true })}
    `.appendNewLineIfNotEmpty();
    */

    
    const fileNode = expandToNode`
        "use strict";

        console.log('UBlock');
        
        console.log('Partie : ${model.bluePlayer} (Blue) contre ${model.yellowPlayer} (Yellow) contre ${model.redPlayer} (Red) contre ${model.greenPlayer} (Green)');
        console.log('Taille du plateau: ${model.taille}');
        console.log('Forme du plateau: ${model.forme}');
        console.log('Les tuiles définies pour cette partie : ${model.tuiles}');
        console.log('contraintes ?: ${model.contrainte}');
        console.log('actions possibles: ${model.action}');
        console.log('win ?: ${model.win}');
    `.appendNewLineIfNotEmpty();

    if (!fs.existsSync(data.destination)) {
        fs.mkdirSync(data.destination, { recursive: true });
    }
    fs.writeFileSync(generatedFilePath, toString(fileNode));
    return generatedFilePath;
}

// ------------------Les règles du jeu------------------

const SHAPES: Record<string, string> = {
    un: 'a single square',
    deux: 'a domino (2 squares)',
    trois: 'a straight piece of 3 squares',
    quatre: 'a straight piece of 4 squares',
    l: 'a small L (3 squares)',
    L: 'a big L (4 squares)',
    carre: 'a 2x2 square',
    Z: 'a Z piece',
    T: 'a T piece',
};

const ORIENTATIONS = [
    'in its default orientation',
    'rotated 90° clockwise',
    'rotated 180°',
    'rotated 90° counter-clockwise',
];

function describeTile(tile: Tuile): string {
    const shape = SHAPES[tile.forme] ?? tile.forme;
    const orient = tile.orientation !== undefined
        ? `, ${ORIENTATIONS[Number(tile.orientation)] ?? `orientation ${tile.orientation}`}`
        : '';
    return `${tile.name}: ${shape}${orient}`;
}

export function generateRules(game: Game): string {
    // texte afficher tel quel dans la page web :)
    return expandToString`

        The players are : 
        - ${game.bluePlayer}
        - ${game.yellowPlayer} 
        ${game.redPlayer == undefined ? undefined : '- ' + game.redPlayer} 
        ${game.greenPlayer == undefined ? undefined : '- ' + game.greenPlayer}

        The board is a ${game.forme} with a border size of ${game.taille} cells.

        Each player owns a set of tiles:
        ${game.tuiles.entries.map(e => `- ${e.count} x ${e.tuile.ref ? describeTile(e.tuile.ref) : '?'}`).join('\n')}

        Players play in turn. Each player places tiles in one orientation only (horizontal or vertical), chosen before the first move. A tile can never be placed on a cell that is already occupied.
        ${game.action === 'Pose'
            ? 'On your turn you place one of your tiles on the board. You can\'t move your tiles once they are placed.'
            : 'On your turn you either place one of your tiles on the board, or move a tile of yours that is already placed.'}
        ${game.contrainte.includes('coin')
            ? 'A tile you place must touch by a corner, at least one tile of yours already on the board.' : undefined}
        ${game.contrainte.includes('couleur')
            ? 'A tile you place can\'t share an edge with another tile of your own color.' : undefined}
        
        ${game.win === 'blocked'
            ? 'A player who can\'t place any tile is blocked. The last player who is still able to play wins.'
            : 'When every player is blocked, the game ends. Each occupied cell of a player scores 1 point, and the player with the most points wins.'}
    `;
}


// --------------------La page web------------------------------------

// 1. Écrit <destination>/<nom du jeu>.html et renvoie son chemin.
export function writeHtml(game: Game, destination = 'generated'): string {
    const file = path.join(destination, `${game.name}.html`);
    fs.mkdirSync(destination, { recursive: true });
    fs.writeFileSync(file, generateHtml(game));
    return file;
}

// 2. Configurer le jeu à partir de l'AST avec les règles du jeu
function toConfig(game: Game) {
    const entry = game.tuiles.entries[0];
    const shape = entry.tuile.ref?.forme; // forme du plateau

    // TODO : à rafiner pour les autres variantes
    const supported =
        game.action === 'Pose' 
        && game.win === 'blocked' 
        && game.tuiles.entries.length === 1 
        && (shape === 'un' || (shape === 'deux' && game.forme === 'Carré'))
        && !game.redPlayer && !game.greenPlayer // à enlever/mettre en optionnel pour blockus
        && !game.contrainte.includes('coin'); 
        
    if (!supported) {
        throw new Error(`« ${game.name} » : seul le Domineering et Col sont gérés pour l'instant.`);
    }
    return {
        // TODO : à rafiner pour les autres variantes
        name: game.name,
        players: [game.bluePlayer, game.yellowPlayer], 
        size: Number(game.taille),
        stock: Number(entry.count), // nombre de pièces par joueur
        hex: game.forme === 'Hexagone', // pour le Col
        domino: shape === 'deux',
        noSameColor: game.contrainte.includes('couleur'),
        rules: generateRules(game)
    };
}

// 3. Créer la page web (de base commune pour toutes les variantes)
export function generateHtml(game: Game): string {
    // va chercher le css et template de toutes les variantes (game.js)
    const css = fs.readFileSync(new URL('../web/style.css', import.meta.url), 'utf-8');
    const js = fs.readFileSync(new URL('../web/game.js', import.meta.url), 'utf-8');
    
    // évite qu'un nom de joueur contenant "</script>" casse la page (c'est claude qui dit ça)
    const gameConfig = toConfig(game)
    const config = JSON.stringify(gameConfig).replace(/</g, '\\u003c');

    // TODO : à rafiner pour les autres variantes mais normalement pas trop
    // pour Domineering qui a l'option de choisir l'orientation (contrairement à Col) : on a ${gameConfig.domino ? '' : 'hidden'}
    return `<!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${game.name}</title>
        <style>
        ${css}
        </style>
    </head>
    <body>
        <main>
            <h1>${game.name}</h1>
            <div class="layout">
                <section>
                <div id="board"></div>
                <p id="status" aria-live="polite"></p>
                <button id="restart">New game</button>
                </section>
                <aside>
                <div class="panel">
                    <h2>Players</h2>
                    <div id="players"></div>
                    <label ${gameConfig.domino ? '' : 'hidden'}>Orientation of the first player
                    <select id="orientation">
                        <option value="h">horizontal</option>
                        <option value="v">vertical</option>
                    </select>
                    </label>
                </div>
                <div class="panel">
                    <h2>Rules</h2>
                    <p id="rules"></p>
                </div>
                <div class="panel">
                    <h2>History</h2>
                    <ol id="history"></ol>
                </div>
                </aside>
            </div>
        </main>
        <script>
        const GAME = ${config};
        ${js}
        </script>
    </body>
    </html>
    `;
}