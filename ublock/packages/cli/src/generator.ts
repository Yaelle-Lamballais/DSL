import type { Game } from 'u-block-language';
import { expandToNode, toString } from 'langium/generate';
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
        console.log('contraintes par coin ?: ${model.coin}');
        console.log('contraintes par couleur ?: ${model.couleur}');
        console.log('actions possibles: ${model.action}');
        console.log('win ?: ${model.win}');
    `.appendNewLineIfNotEmpty();

    if (!fs.existsSync(data.destination)) {
        fs.mkdirSync(data.destination, { recursive: true });
    }
    fs.writeFileSync(generatedFilePath, toString(fileNode));
    return generatedFilePath;
}
