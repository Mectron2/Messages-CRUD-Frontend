import CreateMessageDto from "./CreateMessageDto.js";

export type FeedActions = {
    handleCreateMessage: (dto: CreateMessageDto) => Promise<void>;
};