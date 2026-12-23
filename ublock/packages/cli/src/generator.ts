<<<<<<< Updated upstream
import type { Game, Tuile } from 'u-block-language';
import { expandToNode, expandToString, toString } from 'langium/generate';
=======
import type { Game } from 'u-block-language';
//import { expandToNode, toString, expandToString } from 'langium/generate';
import { expandToString } from 'langium/generate';
>>>>>>> Stashed changes
import * as fs from 'node:fs';
//import * as path from 'node:path';
//import { extractDestinationAndName } from './util.js';

/*
export function generateJavaScript(model: Game, filePath: string, destination: string | undefined): string {
    const data = extractDestinationAndName(filePath, destination);
    const generatedFilePath = `${path.join(data.destination, data.name)}.js`;

    /*
    const fileNode = expandToNode`
        "use strict";

        ${joinToNode(model.greetings, greeting => `console.log('Hello, ${greeting.person.ref?.name}!');`, { appendNewLineIfNotEmpty: true })}
    `.appendNewLineIfNotEmpty();
    */

    /*
    const fileNode = expandToNode`
        "use strict";

        console.log('UBlock');
        
        console.log('Partie : ${model.bluePlayer} (Blue) contre ${model.yellowPlayer} (Yellow) contre ${model.redPlayer} (Red) contre ${model.greenPlayer} (Green)');
        console.log('Taille du plateau: ${model.taille}');
        console.log('Forme du plateau: ${model.forme}');
        console.log('Les tuiles définies pour cette partie : ${model.tuiles}');
        console.log('contraintes ?: ${model.contraine}');
        console.log('actions possibles: ${model.action}');
        console.log('win ?: ${model.win}');
    `.appendNewLineIfNotEmpty();

    if (!fs.existsSync(data.destination)) {
        fs.mkdirSync(data.destination, { recursive: true });
    }
    fs.writeFileSync(generatedFilePath, toString(fileNode));
    return generatedFilePath;
}
<<<<<<< Updated upstream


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
    return expandToString`
        ${game.name}

        The players are : 
        - ${game.bluePlayer}
        - ${game.yellowPlayer} 
        ${game.redPlayer == undefined ? undefined : '- ' + game.redPlayer} 
        ${game.greenPlayer == undefined ? undefined : '- ' + game.greenPlayer}

        The board is a ${game.forme} with a border size of ${game.taille} cells.

        Each player owns a set of tiles:
        ${game.tuiles.entries.map(e => `- ${e.count} x ${e.tuile.ref ? describeTile(e.tuile.ref) : '?'}`).join('\n')}

        Players play in turn. A tile can never be placed on a cell that is already occupied.
        ${game.action === 'Pose'
            ? 'On your turn you place one of your tiles on the board. You can\'t move your tiles once they are placed.'
            : 'On your turn you either place one of your tiles on the board, or move a tile of yours that is already placed.'}
        ${game.contraine.includes('coin')
            ? 'A tile you place must touch by a corner, at least one tile of yours already on the board.' : undefined}
        ${game.contraine.includes('couleur')
            ? 'A tile you place can\'t share an edge with another tile of your own color.' : undefined}
        
        ${game.win === 'blocked'
            ? 'A player who can\'t place any tile is blocked. The last player who is still able to play wins.'
            : 'When every player is blocked, the game ends. Each occupied cell of a player scores 1 point, and the player with the most points wins.'}
    `;
}
=======
*/


// node packages/cli/bin/cli.js generate examples/example_domineering/program.ublock

export function generateHtml(game: Game): string {
    // packages/cli/web/game.js, lu à partir de packages/cli/out/ (le code compilé)
    const logic = fs.readFileSync(new URL('../web/game.js', import.meta.url), 'utf-8');
    return expandToString`
        <!DOCTYPE html>
        <html lang="en"><head><meta charset="utf-8"><title>${game.name}</title></head>
        <body><h1>${game.name}</h1>
        <div id="board"></div><p id="status"></p>
        <script>
        const GAME = ${JSON.stringify({ name: game.name /* , … */ })};
        ${logic}
        </script>
        </body></html>
    `;
}
>>>>>>> Stashed changes
