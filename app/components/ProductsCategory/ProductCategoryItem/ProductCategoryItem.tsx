import { NavLink } from "react-router";
import type { Product } from "~/types/product.types";

export default function ProductCategoryItem({
  id,
  description,
  image,
  name,
  price,
  weight,
  oldPrice,
  discount,
  discountType,
}: Product) {
  return (
    <li className="category-item">
      <NavLink to={`/product/${id}`}>
        {discount && (
          <span className="category-item__badge">{discount} грн</span>
        )}
        <img
          className="category-item__image"
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
        />
      </NavLink>
      <NavLink to={`/product/${id}`} className="category-item__name">
        {name}
      </NavLink>
      <span className="category-item__weight">{weight}</span>
      <p className="category-item__description">{description}</p>
      <div className="category-item__footer">
        <div className="category-item__prices">
          {oldPrice && (
            <span className="category-item__old-price">{oldPrice} грн</span>
          )}
          <span className="category-item__price">
            {!oldPrice && "Від "}
            {price} грн
          </span>
        </div>
        <NavLink to={`/product/${id}`} className="category-item__button">
          {discountType || "Вибрати"}
        </NavLink>
      </div>
    </li>
  );
}
