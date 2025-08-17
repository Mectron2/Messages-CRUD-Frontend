import ApiModel from "./ApiModel.js";
import Post from "./Post.js";
import type PostResponse from "./PostResponse.js";

export default class SliderModel {
    private totalAppended: number;
    private postsLimit: number;
    private readonly maxPosts: number;
    private readonly dataUrl: string;
    private isLoading: boolean;

    constructor(postsLimit: number, maxPosts: number, dataUrl: string) {
        this.totalAppended = 0;
        this.postsLimit = postsLimit;
        this.maxPosts = maxPosts;
        this.dataUrl = dataUrl;
        this.isLoading = false;
    }

    async loadPosts(limit = this.postsLimit): Promise<Post[]> {
        if (this.isLoading || this.totalAppended >= this.maxPosts) {
            return [];
        }

        this.isLoading = true;
        try {
            const rawPosts: PostResponse[] = await ApiModel.fetchPosts(this.dataUrl, limit, this.totalAppended);
            const posts = rawPosts.map(postData => Post.fromJson(postData));

            this.totalAppended += posts.length;

            return posts;
        } finally {
            this.isLoading = false;
        }
    }

    getIsLoading(): boolean {
        return this.isLoading;
    }

    canLoadMore(): boolean {
        return this.totalAppended < this.maxPosts;
    }
}