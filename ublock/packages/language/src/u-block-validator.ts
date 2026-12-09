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
    };
    registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class UBlockValidator {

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
