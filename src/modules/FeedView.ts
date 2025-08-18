import MessageCard from "./MessageCard.js";
import type Message from "./Message.js";
import CreateMessageDto from "./CreateMessageDto.js";
import type {FeedActions} from "./FeedActions.js";

export default class FeedView {
    private elements: any;
    private actions: FeedActions;

    constructor(sliderElements: any, actions: FeedActions) {
        this.elements = sliderElements;
        this.actions = actions;
    }

    appendCards(messages: Message[]): void {
        const fragment = document.createDocumentFragment();
        for (const message of messages) {
            console.log(message);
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

    addEventListeners(): void {
        this.elements.addMessageButton.addEventListener('click', async () => {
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
        });
    }
}