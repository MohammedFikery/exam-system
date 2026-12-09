import type { MessageResponse } from '@core/interfaces/message-response.interface';

import type { UserProfileResponse } from './user-profile-response.interface';

export type ConfirmEmailChangeResponse = MessageResponse & UserProfileResponse;
