import PostCard from "./PostCard.js";
import type Post from "./Post.js";
import CreatePostDto from "./CreatePostDto.js";
import type {SliderActions} from "./SliderActions.js";

export default class SliderView {
    private elements: any;
    private actions: SliderActions;

    constructor(sliderElements: any, actions: SliderActions) {
        this.elements = sliderElements;
        this.actions = actions;
    }

    appendCards(posts: Post[]): void {
        const fragment = document.createDocumentFragment();
        for (const post of posts) {
            console.log(post);
            fragment.appendChild(new PostCard(post).getElement());
        }
        this.elements.postsSlider.appendChild(fragment);
    }

    appendCardsToTop(posts: Post[]): void {
        const fragment = document.createDocumentFragment();
        for (const post of posts) {
            fragment.appendChild(new PostCard(post).getElement());
        }
        this.elements.postsSlider.prepend(fragment);
    }

    setLoadingState(isLoading: boolean): void {
        let loader = this.elements.postsSlider.querySelector('.loader');

        if (isLoading) {
            this.elements.postsSlider.style.transform = `translateY(-${70}px)`;

            if (!loader) {
                loader = document.createElement('div');
                loader.className = 'loader';
                this.elements.postsSlider.appendChild(loader);
            }
        } else {
            loader?.remove();
            this.elements.postsSlider.style.transform = `translateY(${0}px)`;
        }
    }

    addEventListeners(): void {
        this.elements.addPostButton.addEventListener('click', async () => {
            const userIdRaw = this.elements.userIdInput.value;
            const text: string = this.elements.textInput.value;

            const userId = Number(userIdRaw);
            if (!Number.isInteger(userId)) {
                console.warn("Invalid userId:", userIdRaw);
                return;
            }

            const postDto = new CreatePostDto(userId, text);

            try {
                await this.actions.handleCreatePost(postDto);
            } catch (err) {
                console.error("Failed to create post from view:", err);
            }
        });
    }
}