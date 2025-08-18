import CreateMessageDto from './CreateMessageDto.js';
import type UpdateMessageDto from './UpdateMessageDto.js';

export type FeedActions = {
    handleCreateMessage: (dto: CreateMessageDto) => Promise<void>;
    loadNextBlock: () => Promise<void>;
    handleDeleteMessage: (id: number) => Promise<void>;
    handleEditMessage: (id: number, dto: UpdateMessageDto) => Promise<void>;
};
