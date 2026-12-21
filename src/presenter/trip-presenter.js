import NewEventFiltersView from '../view/new-event-filters-view.js';
import NewEventSortView from '../view/new-event-sort-view.js';
import PointAdditionForm from '../view/point-addition-form.js';
import RoutePoint from '../view/route-point.js';
import TripListView from '../view/trip-list-view.js';

import { render } from '../render.js';

export default class TripPresenter {
  tripListComponent = new TripListView();

  constructor({ tripContainer, filtersContainer }) {
    this.tripContainer = tripContainer;
    this.filtersContainer = filtersContainer;
  }

  init() {
    render(new NewEventFiltersView(), this.filtersContainer);
    render(new NewEventSortView(), this.tripContainer);
    render(new PointAdditionForm(), this.tripContainer);
    render(this.tripListComponent, this.tripContainer);

    for (let i = 0; i < 3; i++) {
      render(new RoutePoint(), this.tripListComponent.getElement());
    }
  }
}

