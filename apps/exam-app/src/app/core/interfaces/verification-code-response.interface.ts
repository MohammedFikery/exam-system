import type { MessageResponse } from './message-response.interface';

export interface VerificationCodeResponse extends MessageResponse {
  code?: string;
}
