export interface AddCopyRequest {
  bookId: number;
  barcode: string;
}

export interface UpdateCopyRequest {
  id: number;
  barcode: string;
}
