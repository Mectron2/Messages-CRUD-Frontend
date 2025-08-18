import MessageCard from './MessageCard.js';
import type Message from './Message.js';
import CreateMessageDto from './CreateMessageDto.js';
import type { FeedActions } from './FeedActions.js';

export default class FeedView {
    private readonly elements: any;
    private readonly actions: FeedActions;

    constructor(pageElements: any, actions: FeedActions) {
        this.elements = pageElements;
        this.actions = actions;
    }

    createCardsFragment(messages: Message[]): DocumentFragment {
        const fragment = document.createDocumentFragment();
        for (const message of messages) {
            fragment.appendChild(new MessageCard(message).getElement());
        }
        return fragment;
    }

    appendCards(messages: Message[]): void {
        const fragment = this.createCardsFragment(messages);
        this.elements.messagesFeed.appendChild(fragment);
    }

    appendCardsToTop(messages: Message[]): void {
        const fragment = this.createCardsFragment(messages);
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
        if (target.matches('.button_delete')) {
            const card = target.closest('.message__card') as HTMLElement;
            if (card) {
                if (confirm(`Are you sure you want to delete this message?`)) {
                    const id = card.dataset.id as string;
                    await this.actions.handleDeleteMessage(Number(id));
                }
            }
        }
    }

    private async handleCreateClick(): Promise<void> {
        const userIdRaw = this.elements.userIdInput.value;
        const text: string = this.elements.textInput.value;

        const userId = Number(userIdRaw);
        if (!Number.isInteger(userId) || userId <= 0) {
            alert(`Invalid userId. Must be a positive integer.`);
            return;
        }

        if (!text.trim()) {
            alert('Text cannot be empty.');
            return;
        }

        const messageDto = new CreateMessageDto(userId, text);

        try {
            await this.actions.handleCreateMessage(messageDto);
        } catch (err) {
            console.error('Failed to create message:', err);
        }
    }

    private handleScroll = (() => {
        let timeout: ReturnType<typeof setTimeout> | null = null;

        return async (): Promise<void> => {
            if (timeout) clearTimeout(timeout);

            timeout = setTimeout(async () => {
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const windowHeight = window.innerHeight;
                const docHeight = document.documentElement.scrollHeight;

                if (scrollTop + windowHeight >= docHeight - 50) {
                    await this.actions.loadNextBlock();
                }
            }, 150);
        };
    })();

    private enterEditMode(card: HTMLElement): void {
        if (card.classList.contains('editing')) return;
        card.classList.add('editing');

        const editButton = card.querySelector('.button_edit') as HTMLElement;
        const deleteButton = card.querySelector('.button_delete') as HTMLElement;
        editButton.style.display = 'none';
        deleteButton.style.display = 'none';

        const contentEl = card.querySelector('.message__card-content') as HTMLElement;
        const currentText = contentEl.textContent as string;

        if (contentEl) contentEl.style.display = 'none';

        const textarea = document.createElement('textarea');
        textarea.classList.add('input', 'input_patch-message');
        textarea.value = currentText;
        textarea.rows = 4;

        const footerEl = card.querySelector('.message__card-footer') as HTMLElement;
        const controlContainer = card.querySelector('.message__card-control') as HTMLElement;
        card.insertBefore(textarea, footerEl);

        const saveBtn = document.createElement('button');
        saveBtn.classList.add('button', 'button_save', 'button_icon');

        const saveIcon = FeedView.createSvgIcon('save');
        saveBtn.appendChild(saveIcon);

        const cancelBtn = document.createElement('button');
        cancelBtn.classList.add('button', 'button_cancel', 'button_icon');

        const cancelIcon = FeedView.createSvgIcon('cancel');
        cancelBtn.appendChild(cancelIcon);

        controlContainer.appendChild(cancelBtn);
        controlContainer.appendChild(saveBtn);

        textarea.focus();
    }

    private exitEditMode(card: HTMLElement, restoreText?: string): void {
        card.classList.remove('editing');

        const textarea = card.querySelector('.input_patch-message') as HTMLTextAreaElement | null;
        if (textarea) textarea.remove();

        const contentEl = card.querySelector('.message__card-content') as HTMLElement | null;
        if (contentEl) {
            if (typeof restoreText === 'string') contentEl.textContent = restoreText;
            contentEl.style.display = '';
        }

        const saveBtn = card.querySelector('.button_save') as HTMLElement | null;
        const cancelBtn = card.querySelector('.button_cancel') as HTMLElement | null;
        const editButton = card.querySelector('.button_edit') as HTMLElement;
        const deleteButton = card.querySelector('.button_delete') as HTMLElement;
        editButton.style.display = 'block';
        deleteButton.style.display = 'block';
        saveBtn?.remove();
        cancelBtn?.remove();
    }

    private async handleEditClick(event: Event): Promise<void> {
        const target = event.target as HTMLElement;

        if (target.matches('.button_edit')) {
            const card = target.closest('.message__card') as HTMLElement;
            if (card) {
                this.enterEditMode(card);
            }
            return;
        }

        if (target.matches('.button_save')) {
            const card = target.closest('.message__card') as HTMLElement;
            if (!card) return;
            const id = Number(card.dataset.id);
            const textarea = card.querySelector(
                '.input_patch-message'
            ) as HTMLTextAreaElement | null;
            if (!textarea) return;

            const newText = textarea.value.trim();
            if (!newText) {
                alert('Text cannot be empty.');
                return;
            }

            try {
                await this.actions.handleEditMessage(id, { text: newText });
                this.exitEditMode(card, newText);
            } catch (err) {
                console.error('Failed to save message:', err);
            }
            return;
        }

        if (target.matches('.button_cancel')) {
            const card = target.closest('.message__card') as HTMLElement;
            if (!card) return;

            this.exitEditMode(card);
            return;
        }
    }

    private handleModalClose(event: Event): void {
        const target = event.target as HTMLElement;

        if (!target.closest('.modal__content')) {
            const modal = target.closest('.modal') as HTMLElement;
            if (modal) {
                modal.style.display = 'none';
            }
        }
    }

    private handleModalShow(): void {
        const modal = this.elements.modal as HTMLElement;
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    bindEvents(): void {
        this.elements.messagesFeed.addEventListener('click', async (e: Event) => {
            await this.handleDeleteClick(e);
            await this.handleEditClick(e);
        });

        this.elements.modal.addEventListener('click', (e: Event) => this.handleModalClose(e));
        this.elements.showModalButton.addEventListener('click', () => this.handleModalShow());

        this.elements.addMessageButton.addEventListener('click', () => this.handleCreateClick());

        let scrollTimeout: number | undefined;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = window.setTimeout(() => this.handleScroll(), 50);
        });
    }

    static createSvgIcon(iconName: string): SVGElement {
        const svgNamespace = 'http://www.w3.org/2000/svg';
        const svgElement = document.createElementNS(svgNamespace, 'svg');
        svgElement.setAttribute('class', `button__icon`);
        svgElement.setAttribute('viewBox', '0 0 24 24');

        const useElement = document.createElementNS(svgNamespace, 'use');
        useElement.setAttribute('href', `#icon-${iconName}`);
        svgElement.appendChild(useElement);

        return svgElement;
    }

    getPageElements(): any {
        return this.elements;
    }
}
