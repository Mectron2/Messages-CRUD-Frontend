export default class Post {
    constructor(id, userId, text, createdAt) {
        this.id = id;
        this.userId = userId;
        this.text = text;
        this.createdAt = createdAt;
    }

    static fromJson(json) {
        return new Post(json.id, json.userId, json.text, json.createdAt);
    }
}