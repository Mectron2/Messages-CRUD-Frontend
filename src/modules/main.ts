import FeedView from './FeedView.js';
import FeedModel from './FeedModel.js';
import FeedController from './FeedController.js';

const DATA_URL = 'http://localhost:3000/messages';
const MESSAGES_LIMIT = 10;

const pageElements = {
    userIdInput: document.querySelector('.modal__user-id-input'),
    textInput: document.querySelector('.modal__text-input'),
    addMessageButton: document.querySelector('.button_add-message'),
    messagesFeed: document.querySelector('.messages__feed'),
    modal: document.querySelector('.modal'),
    showModalButton: document.querySelector('.button_show-modal')
};

const feedModel = new FeedModel(MESSAGES_LIMIT, DATA_URL);
const feedController = new FeedController(feedModel);

const feedView = new FeedView(pageElements, {
    handleCreateMessage: (dto) => feedController.handleCreateMessage(dto),
    loadNextBlock: () => feedController.loadNextBlock(),
    handleDeleteMessage: (id) => feedController.handleDeleteMessage(id),
    handleEditMessage: (id, dto) => feedController.handleEditMessage(id, dto)
});

feedController.setView(feedView);

feedController.init().finally(() => console.debug('Feed initialized successfully.'));
