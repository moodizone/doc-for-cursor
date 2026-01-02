export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  code?: string;
}

export interface UpdateScoreRequest {
  score: number;
  gameId: string;
}

export interface UpdateCardsRequest {
  cards: number;
  gameId: string;
}


