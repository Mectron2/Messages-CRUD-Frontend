export default class PostCard {
    constructor(post) {
        this.element = this.create(post.id, post.userId, post.text, post.createdAt);
    }

    create(id, userId, text, createdAt) {
        const containerElement = document.createElement('article');
        containerElement.classList.add("posts__card");

        const createdAtElement = document.createElement('h3');
        createdAtElement.classList.add("posts__card-title");
        createdAtElement.textContent = createdAt;
        containerElement.appendChild(createdAtElement);

        const textElement = document.createElement('p');
        textElement.classList.add('posts__card-content');
        textElement.textContent = text;
        containerElement.appendChild(textElement);

        const infoElement = document.createElement('div');
        infoElement.classList.add('posts__card-info');
        containerElement.appendChild(infoElement);

        const userElement = document.createElement('p');
        userElement.classList.add("posts__card-user");
        userElement.textContent = `User id: ${userId}`;
        infoElement.appendChild(userElement);

        const idElement = document.createElement('p');
        idElement.classList.add('posts__card-post-id');
        idElement.textContent = `Post id: ${id}`;
        infoElement.appendChild(idElement);

        return containerElement;
    }
}