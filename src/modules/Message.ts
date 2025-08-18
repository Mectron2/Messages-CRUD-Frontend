export default class Message {
    private readonly id: number;
    private readonly userId: number;
    private readonly text: string;
    private readonly createdAt: string;

    constructor(id: number, userId: number, text: string, createdAt: string) {
        this.id = id;
        this.userId = userId;
        this.text = text;
        this.createdAt = createdAt;
    }

    static fromJson(json: {
        id: number;
        userId: number;
        text: string;
        createdAt: string;
    }): Message {
        return new Message(json.id, json.userId, json.text, json.createdAt);
    }

    getId(): number {
        return this.id;
    }

    getUserId(): number {
        return this.userId;
    }

    getText(): string {
        return this.text;
    }

    getCreatedAt(): string {
        return this.createdAt;
    }
}
