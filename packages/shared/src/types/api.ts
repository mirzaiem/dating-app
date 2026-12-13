export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface ApiError {
  code: string;
  message: string;
  field?: string;
}

export interface HealthCheck {
  status: string;
  timestamp: string;
  services: {
    database: string;
    redis: string;
  };
}
