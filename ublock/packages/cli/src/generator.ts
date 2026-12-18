import type { Game } from 'u-block-language';
import { expandToNode, expandToString, toString } from 'langium/generate';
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


export function generateRules(game: Game): string {
    return expandToString`
        ${game.name}

        The players are : 
        - ${game.bluePlayer}
        - ${game.yellowPlayer} 
        ${game.redPlayer == undefined ? undefined : '- ' + game.redPlayer} 
        ${game.greenPlayer == undefined ? undefined : '- ' + game.greenPlayer}

        The board is a ${game.forme} with a border size equal to ${game.taille}.

        You have ${game.tuile.length} tiles :
        ${game.tuile.map(tile => `- ${tile.name}`).join('\n')}

    `;
    /*
    const total = game.deck.entries.reduce((sum, entry) => sum + (isConstant(entry.count) ? entry.count.value : 0), 0);
    const deck = game.deck.entries.map(entry => `${text(entry.count)} ${entry.card.ref!.name}`).join(', ');
    const params = game.params.map(param =>
        `- <${param.name}>: from ${param.min} to ${param.max} (${param.default} if nothing is chosen).`);
        */
    /*return expandToString`
        ${game.name}

        ${open ? 'This description covers several games. Some numbers are chosen before the game starts:' : undefined}
        ${open ? params.join('\n') + '\n' : undefined}
        Two players play chess on a standard board, with all the classical moves.
        ${open ? `The deck is shuffled: ${deck}.` : `The deck has ${total} cards, shuffled: ${deck}.`}
        On your turn you draw one card and apply it:
        ${game.cards.map(card => `- ${card.name}: you ${describe(card)}.`).join('\n')}

        ${game.win === 'capture'
            ? 'You win at once by capturing the enemy king.'
            : 'You win by checkmate. Stalemate is a draw. A king is never captured.'}
        ${game.win === 'capture' ? undefined : game.check === 'continues'
            ? 'A move that gives check does not interrupt your series of moves.'
            : 'A move that gives check ends your series of moves at once.'}
        The game is a draw after 300 turns.
         nb de cartes :  ${game.cards.length}
    `;*/
}
