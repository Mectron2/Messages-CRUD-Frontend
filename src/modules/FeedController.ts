import type FeedModel from "./FeedModel.js";
import type FeedView from "./FeedView.js";
import type CreateMessageDto from "./CreateMessageDto.js";
import Message from "./Message.js";

export default class FeedController {
    private model: FeedModel;
    private view?: FeedView;

    constructor(model: FeedModel) {
        this.model = model;
    }

    setView(view: FeedView): void {
        this.view = view;
    }

    async loadNextBlock(): Promise<void> {
        if (this.model.getIsLoading()) return;

        try {
            this.view?.setLoadingState(true);
            const messages = await this.model.loadMessages();

            if (messages.length > 0) {
                this.view?.appendCards(messages);
            }
        } catch (error) {
            console.error("Error loading messages:", error);
        } finally {
            this.view?.setLoadingState(false);
        }
    }

    async handleCreateMessage(messageDto: CreateMessageDto): Promise<void> {
        try {
            const messageResponse = await this.model.createMessage(messageDto);
            const message = new Message(messageResponse.id, messageResponse.userId, messageResponse.text, messageResponse.createdAt);
            this.view?.appendCardsToTop([message]);
        } catch (error) {
            console.error("Error creating message:", error);
        }
    }

    setScrollEndEventListener(): void {
        let scrollTimeout: number | undefined;

        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);

            scrollTimeout = setTimeout(async () => {
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const windowHeight = window.innerHeight;
                const docHeight = document.documentElement.scrollHeight;

                if ((scrollTop + windowHeight >= docHeight - 50)) {
                    await this.loadNextBlock();
                }
            }, 50);
        });
    }

    async init(): Promise<void> {
        try {
            const initialMessages = await this.model.loadMessages();
            this.setScrollEndEventListener();
            this.view?.appendCards(initialMessages);
            this.view?.addEventListeners();
        } catch (error) {
            console.error("Error initializing slider:", error);
        }
    }
}