import { OcrResponse } from "@/interfaces/ocr";
import axios from "axios";

const ocrUrl = __DEV__ ? process.env.EXPO_PUBLIC_DEV_OCR_URL : process.env.EXPO_PUBLIC_PROD_OCR_URL;

export const ocrRequest = async (uri?: string) => {   
    
    if (ocrUrl === "") {
        console.log("Aucun url de ocr trouvé")
        return
    }

    console.log("running")

    const formData = new FormData();

    formData.append(
        "file", 
        {
            uri: uri,
            type: "image/jpeg",
            name: "image.jpg",                     
        } as unknown as Blob
    );

    return await axios.post<OcrResponse>(
        `${ocrUrl}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );     
}

export const testOcrServer = async () => {
    try {
        const response = await axios.get(ocrUrl as string);

        console.log("OCR SERVER :", response.status);
        console.log(response.data);
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log("MESSAGE :", error.message);
            console.log("CODE :", error.code);
            console.log("URL :", error.config?.url);
        }
    }
};