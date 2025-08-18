import type CreateMessageDto from './CreateMessageDto.js';
import type MessageResponse from './MessageResponse.js';
import type UpdateMessageDto from './UpdateMessageDto.js';

export default class ApiModel {
    static async fetchMessages(url: string, limit = 10, start = 0): Promise<MessageResponse[]> {
        const res = await fetch(`${url}?limit=${limit}&start=${start}`);
        if (!res.ok) throw new Error(`Fetch error: ${res.status}`);
        return res.json();
    }

    static async createMessage(
        url: string,
        messageDto: CreateMessageDto
    ): Promise<MessageResponse> {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: messageDto.toJson()
        });
        if (!res.ok) throw new Error(`Error creating message: ${res.status}`);
        return res.json();
    }

    static async deleteMessage(url: string, id: number): Promise<void> {
        const res = await fetch(`${url}/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error(`Error deleting message: ${res.status}`);
    }

    static async updateMessage(
        baseUrl: string,
        id: number,
        dto: UpdateMessageDto
    ): Promise<MessageResponse> {
        const res = await fetch(`${baseUrl}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dto)
        });
        if (!res.ok) {
            throw new Error(`Failed to update message ${id}: ${res.status}`);
        }
        return res.json();
    }
}
