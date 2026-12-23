import { describe, expect, test } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { EmptyFileSystem } from 'langium';
import { parseDocument } from 'langium/test';
import { createUBlockServices } from '../src/u-block-module.js';
import type { Game } from '../src/generated/ast.js';

//const services = createUBlockServices(EmptyFileSystem).UBlock;
const testDir = path.resolve(__dirname, '../../../examples');
const extension = '.ublock';

let validFiles = fs.readdirSync(testDir).filter(name => name.startsWith("example_")).map(name => path.join(testDir, name, `program${extension}`));

const invalidDir = path.join(testDir, 'invalid');
const invalidFiles = fs.readdirSync(invalidDir).filter(n => n.endsWith(extension)).map(n => path.join(invalidDir, n));

async function assertModelNoErrors(modelText: string): Promise<Game> {
    const services = createUBlockServices(EmptyFileSystem).UBlock;
    const doc = await parseDocument<Game>(services, modelText);
    await services.shared.workspace.DocumentBuilder.build([doc], { validation: true });
    const model = doc.parseResult.value as Game;
    expect(model.$document?.diagnostics?.map(d =>
        `ligne ${d.range.start.line + 1}, col ${d.range.start.character + 1} : ${d.message}`
    )).toEqual([]);
    return model;
}

/** Returns the lines where an error is reported. */
async function assertModelErrors(modelText: string): Promise<number[]> {
    const services = createUBlockServices(EmptyFileSystem).UBlock;
    const doc = await parseDocument<Game>(services, modelText);
    await services.shared.workspace.DocumentBuilder.build([doc], { validation: true });
    const diagnostics = doc.diagnostics ?? [];
    expect(diagnostics.length).toBeGreaterThan(0);
    return diagnostics.map(d => d.range.start.line + 1);
}
/**
describe('Test the AST', () => {
    test('test qui passe', async () => {
        const game = await assertModelNoErrors(`
        Blue: "Bleu"
        Yellow: "Jaune"

        Taille: 6
        Forme: Carré

        tuiles {
          9 x Deux
        }
        tuile Deux: deux

        contrainte couleur
        action Pose 

        win by blocked
        `);
        //expect(game.tuiles.items.length).toBe(1);
        expect(game.action).toBe('Pose');
    });
    test('Domineering, test qui passe pas', async () => {
        const game = await assertModelNoErrors(`
        Blue: "Bleu"
        Yellow: "Jaune"

        Taille: 6
        Forme: Carré

        tuiles {
          9 x Deux
        }
        tuile Deux: deux

        contrainte couleur
        action Pose 

        win by blocked
        `);
        //expect(game.tuiles.items.length).toBe(9);
        expect(game.action).toBe('PoseDeplacement');
    });
    
});
**/
describe('Test the AST', () => {
    test.each(validFiles)('test valid file %s', async (file) => {
        await assertModelNoErrors(fs.readFileSync(file, 'utf-8'));
    }
    );
    test.each(invalidFiles)('test invalid file %s', async (file) => {
        const lines = await assertModelErrors(fs.readFileSync(file, 'utf-8'));
        console.log(`File ${file} has errors on lines: ${lines.join(', ')}`);
    }
    );
});

const readBlocus = fs.readFileSync(path.join(testDir, 'example_blokus', `program${extension}`), 'utf-8');

describe("Contenu de l'AST de blocus", () => {

    test('4 joueurs', async () => {
        const game = await assertModelNoErrors(readBlocus);
        expect(game.redPlayer).toBeDefined();
        expect(game.greenPlayer).toBeDefined();
        expect(game.bluePlayer).toBeDefined();
        expect(game.yellowPlayer).toBeDefined();
    })

    test('taille = 15', async () => {
        const game = await assertModelNoErrors(readBlocus);
        expect(game.taille).toBe(15);
    })

    test('victoire par nb de points', async () => {
        const game = await assertModelNoErrors(readBlocus);
        expect(game.win).toBe('nbpoints');
    });
});