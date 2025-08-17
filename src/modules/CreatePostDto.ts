export default class CreatePostDto {
    private readonly userId: number;
    private readonly text: string;

    constructor(userId: number, text: string) {
        this.userId = userId;
        this.text = text;
    }

    static fromJson(json: { userId: number; text: string }): CreatePostDto {
        return new CreatePostDto(json.userId, json.text);
    }

    toJson(): string {
        return JSON.stringify({
            userId: this.userId,
            text: this.text
        });
    }
}