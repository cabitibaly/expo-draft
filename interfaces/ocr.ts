export interface OcrResponse {
    document_type: string;
    nationalite: string;
    numero_carte: string;
    date_naissance: string;
    date_expiration: string;
    sexe: string;
    nom: string;
    prenoms: string;
}

export const defaultOcrResponse: OcrResponse = {
    document_type: "",
    nationalite: "",
    numero_carte: "",
    date_naissance: "",
    date_expiration: "",
    sexe: "",
    nom: "",
    prenoms: "",
}