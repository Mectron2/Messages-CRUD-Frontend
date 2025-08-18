import MessageCard from "./MessageCard.js";
import type Message from "./Message.js";
import CreateMessageDto from "./CreateMessageDto.js";
import type { FeedActions } from "./FeedActions.js";

export default class FeedView {
    private readonly elements: any;
    private readonly actions: FeedActions;

    constructor(pageElements: any, actions: FeedActions) {
        this.elements = pageElements;
        this.actions = actions;
    }

    appendCards(messages: Message[]): void {
        const fragment = document.createDocumentFragment();
        for (const message of messages) {
            fragment.appendChild(new MessageCard(message).getElement());
        }
        this.elements.messagesFeed.appendChild(fragment);
    }

    appendCardsToTop(messages: Message[]): void {
        const fragment = document.createDocumentFragment();
        for (const message of messages) {
            fragment.appendChild(new MessageCard(message).getElement());
        }
        this.elements.messagesFeed.prepend(fragment);
    }

    setLoadingState(isLoading: boolean): void {
        let loader = this.elements.messagesFeed.querySelector('.loader');

        if (isLoading) {
            this.elements.messagesFeed.style.transform = `translateY(-${70}px)`;

            if (!loader) {
                loader = document.createElement('div');
                loader.className = 'loader';
                this.elements.messagesFeed.appendChild(loader);
            }
        } else {
            loader?.remove();
            this.elements.messagesFeed.style.transform = `translateY(${0}px)`;
        }
    }

    private async handleDeleteClick(event: Event): Promise<void> {
        const target = event.target as HTMLElement;
        if (target.matches(".message__card-delete-button")) {
            const card = target.closest(".message__card") as HTMLElement;
            if (card) {
                const id = card.dataset.id as string;
                await this.actions.handleDeleteMessage(Number(id));
            }
        }
    }

    private async handleCreateClick(): Promise<void> {
        const userIdRaw = this.elements.userIdInput.value;
        const text: string = this.elements.textInput.value;

        const userId = Number(userIdRaw);
        if (!Number.isInteger(userId)) {
            console.warn("Invalid userId:", userIdRaw);
            return;
        }

        const messageDto = new CreateMessageDto(userId, text);

        try {
            await this.actions.handleCreateMessage(messageDto);
        } catch (err) {
            console.error("Failed to create message:", err);
        }
    }

    private async handleScroll(): Promise<void> {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if ((scrollTop + windowHeight >= docHeight - 50)) {
            await this.actions.loadNextBlock();
        }
    }

    bindEvents(): void {
        this.elements.messagesFeed.addEventListener("click", (e: Event) => this.handleDeleteClick(e));
        this.elements.addMessageButton.addEventListener("click", () => this.handleCreateClick());

        let scrollTimeout: number | undefined;
        window.addEventListener("scroll", () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = window.setTimeout(() => this.handleScroll(), 50);
        });
    }

    getPageElements(): any {
        return this.elements;
    }
}
