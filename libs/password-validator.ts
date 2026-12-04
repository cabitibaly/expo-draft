import { PasswordCriteria, PasswordValidation } from "@/interfaces/passwordInterface";

const PASS_CHARS =
    "abcdefghijklmnopqrstuvwxyz" +
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "0123456789" +
    "@#$%&*!";

export function validatePassword(
    password: string,
    personalInfo: (string | null | undefined)[] = []
): PasswordValidation {

    const normalizedPassword = normalize(password);

    const criteria: PasswordCriteria = {
        minLength: password.length >= 8,
        hasLowercase: /[a-z]/.test(password),
        hasUppercase: /[A-Z]/.test(password),
        hasNumber: /\d/.test(password),
        hasSpecial: /[@#$%&*!]/.test(password),
        validCharacters: [...password].every(
            char => PASS_CHARS.includes(char)
        ),
        noPersonalInfo: !personalInfo
            .filter((value): value is string => !!value?.trim())
            .flatMap(value => getPersonalTokens(value))
            .some(token =>
                token.length >= 3 && normalizedPassword.includes(token)
            )
    };

    const score = Object.values(criteria).filter(Boolean).length;

    const isValid = Object.values(criteria).every(Boolean);

    const strength =
        score <= 3 ? "weak" :
        score <= 5 ? "medium" :
        "strong";

    return {
        criteria,
        isValid,
        score,
        strength
    };
}

function normalize(value: string): string {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function getPersonalTokens(value: string): string[] {
    const normalized = normalize(value);

    return [
        normalized,
        ...normalized.split(/[^\p{L}\p{N}]+/u)
    ];
}