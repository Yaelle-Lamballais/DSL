import type { Game } from 'u-block-language';
import { createUBlockServices, UBlockLanguageMetaData } from 'u-block-language';
//import chalk from 'chalk';
import { Command } from 'commander';
import { extractAstNode } from './util.js';

import { NodeFileSystem } from 'langium/node';
import * as url from 'node:url';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { generateRules, generateHtml, writeHtml } from './generator.js';
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

const packagePath = path.resolve(__dirname, '..', 'package.json');
const packageContent = await fs.readFile(packagePath, 'utf-8');


// node packages/cli/bin/cli.js generate examples/example_{nom de la variante}/program.ublock
export const generateAction = async (fileName: string, opts: GenerateOptions): Promise<void> => {
    const services = createUBlockServices(NodeFileSystem).UBlock;

    // 1. on génère le model sous forme d'AST
    //const model = await extractAstNode<Game>(fileName, services);
    //const generatedFilePath = generateJavaScript(model, fileName, opts.destination);
    //console.log(chalk.green(`JavaScript code generated successfully: ${generatedFilePath}`));

    const model = await extractAstNode<Game>(fileName, services);
    await fs.mkdir('generated', { recursive: true });
    await fs.writeFile(`generated/${model.name}.html`, generateHtml(model));

    // 2. on construit la page web
    const game = await extractAstNode<Game>(fileName, services);
    const file = writeHtml(game, opts.destination); 
    console.log(`Page générée : ${file}`);
};

export type GenerateOptions = {
    destination?: string;
}

export default function (): void {
    const program = new Command();


    program.version(JSON.parse(packageContent).version);

    const fileExtensions = UBlockLanguageMetaData.fileExtensions.join(', ');
    program
        .command('generate')
        .argument('<file>', `source file (possible file extensions: ${fileExtensions})`)
        .option('-d, --destination <dir>', 'destination directory of generating')
        .description('generates JavaScript code that prints "Hello, {name}!" for each greeting in a source file')
        .action(generateAction);

    program
        .command('ast')
        .argument('<file>', `source file (possible file extensions: ${fileExtensions})`)
        .description('prints the AST of the program as JSON')
        .action(astAction);  

    program.command('rules').argument('<file>', 'source file')
      .description('prints the rules of the game, in English').action(rulesAction);

    program.parse(process.argv);
}

export const astAction = async (fileName: string): Promise<void> => {
    const services = createUBlockServices(NodeFileSystem).UBlock;
    const model = await extractAstNode<Game>(fileName, services);
    console.log(services.serializer.JsonSerializer.serialize(model, { space: 2 }));
};

export const rulesAction = async (fileName: string): Promise<void> => {
  const services = createUBlockServices(NodeFileSystem).UBlock;
  const model = await extractAstNode<Game>(fileName, services);
  console.log(generateRules(model));
};


/* TP3 : On obtient le joli AST suivant avec examplesTP3_Q2.ublock : 

{
  "$type": "Game",
  "bluePlayer": "Haymitch",
  "yellowPlayer": "Katniss",      <--- les joueurs non renseignés car pas obligatoires sont pas présents
  "taille": 8,
  "forme": "Hexagone",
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
          "$ref": "#/tuile@1"     <---- plus de valeurs brutes mais des ref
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
  "contrainte": [
    "coin"
  ],
  "action": [
    "Pose"
  ],
  "win": "blocked"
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
  "contrainte": [
    "couleur"
  ],
  "action": [
    "Pose"
  ],
  "win": "nbpoints"
}


*/