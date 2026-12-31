import { ApiError } from "@/interfaces/apiError"
import { ocrRequest } from "@/services/ocr.service"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import Toast from "react-native-toast-message"

export const useOcrService = () => {
    const {mutate, data, isPending, isError, isSuccess, reset} = useMutation({
        mutationFn: ocrRequest,
        onSuccess: async (res) => {            
            Toast.show({
                type: 'success',
                text1: 'Scan de document',
                text2: "Recupération des informations du document réussie",
                visibilityTime: 5000               
            })             
            // router.push(`/scan/form?nom=${res?.data?.nom}&prenoms=${res?.data?.prenoms}&numero_carte=${res?.data?.numero_carte}&document_type=${res?.data?.document_type}`)
            console.log(res?.data)
        },
        onError: (error) => {
            const axiosError = error as AxiosError<ApiError>            
            Toast.show({ 
                type: 'error', 
                text1: 'Error', 
                text2: axiosError.response?.data.detail || "Une erreur est survenue", 
                visibilityTime: 5000               
            })            
        },
    })

    return {
        ocrService: mutate,
        isPending,
        isError,
        isSuccess,
        reset,
        data
    }
}