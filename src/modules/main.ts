import FeedView from "./FeedView.js";
import FeedModel from './FeedModel.js';
import FeedController from './FeedController.js';

const DATA_URL = "http://localhost:3000/messages";
const MESSAGES_LIMIT = 10;

const sliderElements = {
    userIdInput: document.querySelector('.modal__user-id-input'),
    textInput: document.querySelector('.modal__text-input'),
    addMessageButton: document.querySelector('.modal__add-message-button'),
    messagesFeed: document.querySelector('.messages__feed'),
};

const sliderModel = new FeedModel(MESSAGES_LIMIT, DATA_URL)
const sliderController = new FeedController(sliderModel);

const sliderView = new FeedView(sliderElements, {
    handleCreateMessage: (dto) => sliderController.handleCreateMessage(dto)
});

sliderController.setView(sliderView);

sliderController.init().finally(() => console.debug("Slider initialized successfully."));