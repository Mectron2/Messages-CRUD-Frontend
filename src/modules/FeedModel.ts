import ApiModel from './ApiModel.js';
import Message from './Message.js';
import type MessageResponse from './MessageResponse.js';
import type CreateMessageDto from './CreateMessageDto.js';
import type UpdateMessageDto from './UpdateMessageDto.js';

export default class FeedModel {
    private totalAppended: number;
    private messagesLimit: number;
    private readonly dataUrl: string;
    private isLoading: boolean;
    private lastAppended: number = 1;

    constructor(messagesLimit: number, dataUrl: string) {
        this.totalAppended = 0;
        this.messagesLimit = messagesLimit;
        this.dataUrl = dataUrl;
        this.isLoading = false;
    }

    async loadMessages(limit = this.messagesLimit): Promise<Message[]> {
        if (this.isLoading || this.lastAppended === 0) {
            return [];
        }

        this.isLoading = true;
        try {
            const rawMessages: MessageResponse[] = await ApiModel.fetchMessages(
                this.dataUrl,
                limit,
                this.totalAppended
            );
            const messages = rawMessages.map((messageData) => Message.fromJson(messageData));

            this.totalAppended += messages.length;
            this.lastAppended = messages.length;

            return messages;
        } finally {
            this.isLoading = false;
        }
    }

    async createMessage(messageDto: CreateMessageDto): Promise<MessageResponse> {
        const createdMessageResponse = await ApiModel.createMessage(this.dataUrl, messageDto);
        this.totalAppended++;
        return createdMessageResponse;
    }

    async deleteMessage(messageId: number): Promise<void> {
        await ApiModel.deleteMessage(this.dataUrl, messageId);
        this.totalAppended--;
    }

    async updateMessage(messageId: number, dto: UpdateMessageDto): Promise<MessageResponse> {
        return await ApiModel.updateMessage(this.dataUrl, messageId, dto);
    }

    getIsLoading(): boolean {
        return this.isLoading;
    }
}
