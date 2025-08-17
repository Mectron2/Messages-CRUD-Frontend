import CreatePostDto from "./CreatePostDto.js";

export type SliderActions = {
    handleCreatePost: (dto: CreatePostDto) => Promise<void>;
};