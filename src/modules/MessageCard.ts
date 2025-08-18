import type Message from './Message.js';
import FeedView from './FeedView.js';

export default class MessageCard {
    private readonly element: HTMLElement;

    constructor(message: Message) {
        this.element = this.create(
            message.getId(),
            message.getUserId(),
            message.getText(),
            message.getCreatedAt()
        );
    }

    create(id: number, userId: number, text: string, createdAt: string): HTMLElement {
        const containerElement = document.createElement('article');
        containerElement.classList.add('message__card');
        containerElement.dataset.id = id.toString();

        const textElement = document.createElement('h3');
        textElement.classList.add('message__card-content');
        textElement.textContent = text;
        containerElement.appendChild(textElement);

        const footerElement = document.createElement('div');
        footerElement.classList.add('message__card-footer');
        containerElement.appendChild(footerElement);

        const infoElement = document.createElement('div');
        infoElement.classList.add('message__card-info');
        footerElement.appendChild(infoElement);

        const userElement = document.createElement('p');
        userElement.classList.add('message__card-user');
        userElement.textContent = `User id: ${userId}`;
        infoElement.appendChild(userElement);

        const idElement = document.createElement('p');
        idElement.classList.add('message__card-message-id');
        idElement.textContent = `Message id: ${id}`;
        infoElement.appendChild(idElement);

        const createdAtElement = document.createElement('p');
        createdAtElement.classList.add('message__card-date');
        createdAtElement.textContent = new Date(createdAt).toLocaleString();
        infoElement.appendChild(createdAtElement);

        const controlElement = document.createElement('div');
        controlElement.classList.add('message__card-control');
        footerElement.appendChild(controlElement);

        const editButton = document.createElement('button');
        editButton.classList.add('button', 'button_icon', 'button_edit');
        controlElement.appendChild(editButton);

        const editIcon = FeedView.createSvgIcon('edit');
        editButton.appendChild(editIcon);

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('button', 'button_icon', 'button_delete');
        controlElement.appendChild(deleteButton);

        const deleteIcon = FeedView.createSvgIcon('delete');
        deleteButton.appendChild(deleteIcon);

        return containerElement;
    }

    getElement(): HTMLElement {
        return this.element;
    }
}
