import type { UBlock } from 'ublock-language';
import { expandToNode, joinToNode, toString } from 'langium/generate';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { extractDestinationAndName } from './util.js';

export function generateJavaScript(model: UBlock, filePath: string, destination: string | undefined): string {
    const data = extractDestinationAndName(filePath, destination);
    const generatedFilePath = `${path.join(data.destination, data.name)}.js`;

    // On modifie le contenu généré ici
    const fileNode = expandToNode`
        "use strict";

        console.log("Lancement du jeu UBlock...");
        console.log("Joueurs : ${model.bluePlayer}, ${model.yellowPlayer}");
        console.log("Le jeu se termine par : ${model.win}");
    `.appendNewLineIfNotEmpty();

    if (!fs.existsSync(data.destination)) {
        fs.mkdirSync(data.destination, { recursive: true });
    }
    fs.writeFileSync(generatedFilePath, toString(fileNode));
    return generatedFilePath;
}