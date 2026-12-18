/* 3 vérifications à implémenter :
- Taille doit être strictement supérieure à 0 --> erreur
- Le nom des tuiles doit commencer par une majuscule --> warning
- Le deck de tuiles ne peut pas être vide --> erreur 
*/

import type { ValidationChecks } from 'langium';
import type { UBlockAstType } from './generated/ast.js';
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

    checkUpperCaseLetter((game: Game, accept: ValidationAcceptor): void {
    const names = new Set<string>();
        for (const t of game.tuiles) {
            if (t.tuile.name.startsWith( t.tuile.name.charAt(0).toLowerCase())){
              accept('warning', `Card '${t.tuile.name}' must start with an upper case letter`, { node: t, property: 'name' });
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
