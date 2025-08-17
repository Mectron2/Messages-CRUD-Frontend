import type CreatePostDto from "./CreatePostDto.js";
import type PostResponse from "./PostResponse.js";

export default class ApiModel {
    static async fetchPosts(url: string, limit = 10, start = 0): Promise<PostResponse[]> {
        const res = await fetch(`${url}?limit=${limit}&start=${start}`);
        if (!res.ok) throw new Error(`Fetch error: ${res.status}`);
        return res.json();
    }

    static async addPost(url: string, postDto: CreatePostDto): Promise<PostResponse> {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: postDto.toJson()
        });
        if (!res.ok) throw new Error(`Add post error: ${res.status}`);
        return res.json();
    }
}