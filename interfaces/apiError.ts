export interface ApiError {
    instance: string  
    status: number
    detail: string
    title: string
    code?: string
}