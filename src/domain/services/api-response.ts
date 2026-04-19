export interface ApiResponse<T> {
  statusCode: number
  status: 'success' | 'error'
  message: string
  data: T
  errors?: string | Array<string>
}
