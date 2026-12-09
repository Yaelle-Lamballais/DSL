import type { Game } from 'u-block-language';
import { createUBlockServices, UBlockLanguageMetaData } from 'u-block-language';
import chalk from 'chalk';
import { Command } from 'commander';
import { extractAstNode } from './util.js';
import { generateJavaScript } from './generator.js';
import { NodeFileSystem } from 'langium/node';
import * as url from 'node:url';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

const packagePath = path.resolve(__dirname, '..', 'package.json');
const packageContent = await fs.readFile(packagePath, 'utf-8');

export const generateAction = async (fileName: string, opts: GenerateOptions): Promise<void> => {
    const services = createUBlockServices(NodeFileSystem).UBlock;
    const model = await extractAstNode<Game>(fileName, services);
    const generatedFilePath = generateJavaScript(model, fileName, opts.destination);
    console.log(chalk.green(`JavaScript code generated successfully: ${generatedFilePath}`));
};

export type GenerateOptions = {
    destination?: string;
}

export default function (): void {
    const program = new Command();


    program.version(JSON.parse(packageContent).version);

    const fileExtensions = UBlockLanguageMetaData.fileExtensions.join(', ');
    // à écrire pour lancer : 
    // 1. npm run build
    // 2. node packages/cli/bin/cli.js generate examples/XXXX.ublock 
    program
        .command('generate')
        .argument('<file>', `source file (possible file extensions: ${fileExtensions})`)
        .option('-d, --destination <dir>', 'destination directory of generating')
        .description('generates JavaScript code that prints "Hello, {name}!" for each greeting in a source file')
        .action(generateAction);

    // à écrire pour lancer :
    // 1. npm run build
    // 2. node packages/cli/bin/cli.js ast examples/XXXXX.ublock 
    program
        .command('ast')
        .argument('<file>', `source file (possible file extensions: ${fileExtensions})`)
        .description('prints the AST of the program as JSON')
        .action(astAction);

    program.parse(process.argv);
}

// généré par claude car comment on devine sinon (pfffff)
export const astAction = async (fileName: string): Promise<void> => {
    const services = createUBlockServices(NodeFileSystem).UBlock;
    const model = await extractAstNode<Game>(fileName, services);
    console.log(services.serializer.JsonSerializer.serialize(model, { space: 2 }));
};


/* TP3 : On obtient le joli AST suivant avec examplesTP3_Q2.ublock : 

{
  "$type": "Game",
  "bluePlayer": "Haymitch",
  "yellowPlayer": "Katniss", <----- on a que les options écrites (les non obligatoires (?) non renseignées ne sont pas présentes (yeay))
  "taille": 8,
  "forme": "Carré",
  "tuiles": {
    "$type": "Les_Tuiles",
    "entries": [
      {
        "$type": "TuileEntry",       <---- on voit que les noms ('UN') sont remplacés par des références à des ID de tuiles
        "count": 2,
        "tuile": {
          "$ref": "#/tuile@0"
        }
      },
      {
        "$type": "TuileEntry",
        "count": 2,
        "tuile": {
          "$ref": "#/tuile@1"
        }
      }
    ]
  },
  "tuile": [
    {
      "$type": "Tuile",
      "name": "UN",
      "forme": "un"
    },
    {
      "$type": "Tuile",
      "name": "leL",
      "forme": "L"
    }
  ],
  "coin": true,
  "action": [
    "Pose"
  ],
  "win": "blocked",
  "couleur": false
}


*/


/* TP3 : On obtient ça avec examplesTP3_Q5.ublock
{
  "$type": "Game",
  "bluePlayer": "Peeta",
  "yellowPlayer": "Katniss",
  "redPlayer": "Finnick",
  "greenPlayer": "Primerose",
  "taille": 15,
  "forme": "Carré",
  "tuiles": {
    "$type": "Les_Tuiles",
    "entries": [
      {
        "$type": "TuileEntry",
        "count": 2,
        "tuile": {
          "$ref": "#/tuile@0"
        }
      },
      {
        "$type": "TuileEntry",
        "count": 2,
        "tuile": {
          "$ref": "#/tuile@1"
        }
      },
      {
        "$type": "TuileEntry",
        "count": 2,
        "tuile": {
          "$ref": "#/tuile@2"
        }
      }
    ]
  },
  "tuile": [
    {
      "$type": "Tuile",
      "name": "UN",
      "forme": "un"
    },
    {
      "$type": "Tuile",
      "name": "leL",
      "forme": "L"
    },
    {
      "$type": "Tuile",
      "name": "leT",
      "forme": "T"
    }
  ],
  "couleur": true,
  "action": [
    "Pose"
  ],
  "win": "nbpoints",
  "coin": false
}

*/