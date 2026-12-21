import TripPresenter from './presenter/trip-presenter.js';

const siteHeaderElement = document.querySelector('.page-header');
const siteFiltersElement = siteHeaderElement.querySelector('.trip-controls__filters');
const siteMainElement = document.querySelector('.page-main');
const siteEventElement = siteMainElement.querySelector('.trip-events');

const tripPresenter = new TripPresenter({
  tripContainer: siteEventElement,
  filtersContainer: siteFiltersElement,
});

tripPresenter.init();
