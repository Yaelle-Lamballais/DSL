import type { ValidationAcceptor, ValidationChecks } from 'langium';
import type { UblockAstType, Person } from './generated/ast.js';
import type { UblockServices } from './ublock-module.js';

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: UblockServices) {
    const registry = services.validation.ValidationRegistry;
    const validator = services.validation.UblockValidator;
    const checks: ValidationChecks<UblockAstType> = {
        Person: validator.checkPersonStartsWithCapital
    };
    registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class UblockValidator {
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
