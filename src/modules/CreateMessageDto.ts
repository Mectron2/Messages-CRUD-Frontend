export default class CreateMessageDto {
    private readonly userId: number;
    private readonly text: string;

    constructor(userId: number, text: string) {
        this.userId = userId;
        this.text = text;
    }

    toJson(): string {
        return JSON.stringify({
            userId: this.userId,
            text: this.text
        });
    }
}
