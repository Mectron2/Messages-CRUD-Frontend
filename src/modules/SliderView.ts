import PostCard from "./PostCard.js";
import type Post from "./Post.js";

export default class SliderView {
    private elements: any;

    constructor(sliderElements: any) {
        this.elements = sliderElements;
    }

    appendCards(posts: Post[]): void {
        const fragment = document.createDocumentFragment();
        for (const post of posts) {
            console.log(post);
            fragment.appendChild(new PostCard(post).getElement());
        }
        this.elements.postsSlider.appendChild(fragment);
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
}