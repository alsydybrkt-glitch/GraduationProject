import type validation from "../../messages/en/validation.json";

export type ValidationCode = keyof typeof validation.errors;

export const code = (value: ValidationCode): ValidationCode => value;
