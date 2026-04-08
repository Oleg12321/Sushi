import StreetSearch from "./StreetSearch/StreetSearch";

import DeliveryInfo from "./DeliveryInfo/DeliveryInfo";
import { rulesDelivery, streetsList } from "./data";
import "./DeliveryAndPayment.css";
import ClientMapView from "./ClientMapView/ClientMapView";
import { useDelivery } from "~/hooks/useDelivery";

export default function DeliveryAndPayment() {
  const { streets, selectedStreet, query, setQuery, selectStreet } =
    useDelivery(streetsList);

  return (
    <div className="delivery-payment">
      <div className="container">
        <h1 className="delivery-payment__title">Доставка та оплата</h1>

        <div className="delivery-payment__container">
          <div className="delivery-payment__main">
            <div className="delivery-payment__map-section">
              <div className="delivery-payment__search-section">
                <StreetSearch
                  streets={streets}
                  query={query}
                  onQueryChange={setQuery}
                  onSelectStreet={selectStreet}
                  selectedStreet={selectedStreet}
                />
              </div>
              <ClientMapView selectedStreet={selectedStreet} />
            </div>

            <div className="delivery-payment__info-section">
              <DeliveryInfo rulesDelivery={rulesDelivery} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
