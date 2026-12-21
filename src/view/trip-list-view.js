import {createElement} from '../render';

function createTripListViewTemplate() {
  return '<ul class="trip-events__list"></ul>';
}

export default class TripListView {
  getTemplate() {
    return createTripListViewTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
