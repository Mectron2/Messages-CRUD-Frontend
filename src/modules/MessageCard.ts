import type Message from './Message.js';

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

        const createdAtElement = document.createElement('h3');
        createdAtElement.classList.add('message__card-date');
        createdAtElement.textContent = createdAt;
        containerElement.appendChild(createdAtElement);

        const textElement = document.createElement('p');
        textElement.classList.add('message__card-content');
        textElement.textContent = text;
        containerElement.appendChild(textElement);

        const infoElement = document.createElement('div');
        infoElement.classList.add('message__card-info');
        containerElement.appendChild(infoElement);

        const userElement = document.createElement('p');
        userElement.classList.add('message__card-user');
        userElement.textContent = `User id: ${userId}`;
        infoElement.appendChild(userElement);

        const idElement = document.createElement('p');
        idElement.classList.add('message__card-message-id');
        idElement.textContent = `Message id: ${id}`;
        infoElement.appendChild(idElement);

        const editButton = document.createElement('button');
        editButton.classList.add('message__card-edit-button');
        editButton.textContent = 'Edit';
        infoElement.appendChild(editButton);

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('message__card-delete-button');
        deleteButton.textContent = 'Delete';
        infoElement.appendChild(deleteButton);

        return containerElement;
    }

    getElement(): HTMLElement {
        return this.element;
    }
}
