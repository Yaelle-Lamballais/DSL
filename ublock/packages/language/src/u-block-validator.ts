/* 3 vérifications à implémenter :
- Taille doit être strictement supérieure à 0 --> erreur
- Le nom des tuiles doit commencer par une majuscule --> warning
- Le deck de tuiles ne peut pas être vide --> erreur 
*/

import type { ValidationAcceptor, ValidationChecks } from 'langium';
import type { Game, UBlockAstType } from './generated/ast.js';
import type { UBlockServices } from './u-block-module.js';

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: UBlockServices) {
    const registry = services.validation.ValidationRegistry;
    const validator = services.validation.UBlockValidator;
    const checks: ValidationChecks<UBlockAstType> = {
        //Person: validator.checkPersonStartsWithCapital
        Game: [validator.checkUpperCaseLetter, 
               validator.checkTaille, 
               validator.checkDeckTuilesNotEmpty]       
    };
    registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class UBlockValidator {

    checkUpperCaseLetter(game: Game, accept: ValidationAcceptor): void {
    //const names = new Set<string>();
        for (const t of game.tuiles.entries) {
            if (t.tuile.$nodeDescription?.name.startsWith( t.tuile.$nodeDescription?.name.charAt(0).toLowerCase())){
              accept('warning', `Tile name '${t.tuile.$nodeDescription?.name}' must start with an upper case letter`, { node: t, property: 'tuile' });
            }
        }
    }

    checkTaille(game : Game, accept: ValidationAcceptor): void {
        if(Number(game.taille) <= 0){
            accept('error', `The board cannot have a size equal to'${game.taille}'. It must be strictly greater than 0`, { node: game, property: 'taille' })
        }
    }

    checkDeckTuilesNotEmpty(game : Game, accept: ValidationAcceptor): void {
        if(game.tuiles.entries.length == 0){
            accept('error', `The list of tiles cannot be empty. The game must have at least one type of tiles.`, { node: game, property: 'tuiles'})
        }else{
            let positive_number_f_tiles : boolean = false
            for(const t of game.tuiles.entries){
                if(Number(t.count) > 0){
                    positive_number_f_tiles = true
                }
            }
            if( ! positive_number_f_tiles){
                accept('error', `All the tiles declared in the list are set to 0 but this is not possible. The game must have at least one type of tiles.`, { node: game, property: 'tuiles'})
            }
        }
    }



    /*
    checkPersonStartsWithCapital(person: Person, accept: ValidationAcceptor): void {
        if (person.name) {
            const firstChar = person.name.substring(0, 1);
            if (firstChar.toUpperCase() !== firstChar) {
                accept('warning', 'Person name should start with a capital.', { node: person, property: 'name' });
            }
        }
    }
    */

}
