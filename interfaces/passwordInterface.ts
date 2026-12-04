export interface PasswordCriteria {
    minLength: boolean;
    hasLowercase: boolean;
    hasUppercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
    validCharacters: boolean;
    noPersonalInfo: boolean;
}

export interface PasswordValidation {
    criteria: PasswordCriteria;
    isValid: boolean;
    score: number;
    strength: "weak" | "medium" | "strong";
}