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

    async handleDeleteMessage(id: number): Promise<void> {
        try {
            await this.model.deleteMessage(id);
            const messageElement: HTMLElement = this.view?.getPageElements().messagesFeed.querySelector(`[data-id="${id}"]`);
            if (messageElement) {
                messageElement.remove();
            }
        } catch (error) {
            console.error("Error deleting message:", error);
        }
    }

    async init(): Promise<void> {
        try {
            const initialMessages = await this.model.loadMessages();
            this.view?.appendCards(initialMessages);
            this.view?.bindEvents();
        } catch (error) {
            console.error("Error initializing feed:", error);
        }
    }
}