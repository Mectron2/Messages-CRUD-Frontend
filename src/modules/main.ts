import SliderView from "./SliderView.js";
import SliderModel from './SliderModel.js';
import SliderController from './SliderController.js';

const DATA_URL = "http://localhost:3000/messages";
const MAX_POSTS = 28;
const POSTS_LIMIT = 10;

const sliderElements = {
    postsSlider: document.querySelector('.posts__slider'),
};

const sliderModel = new SliderModel(POSTS_LIMIT, MAX_POSTS, DATA_URL);
const sliderView = new SliderView(sliderElements);
const sliderController = new SliderController(sliderModel, sliderView);
sliderController.init().finally(() => console.debug("Slider initialized successfully."));