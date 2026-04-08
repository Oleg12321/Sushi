// components/ProductModal/ProductModal.tsx
import { useEffect } from "react";
import type { Product } from "~/types/product.types";
import "./ProductModal.css";
import type { ProductModalProps } from "./ProductModal.types";
import { useModalClose } from "~/hooks/useModalClose";

export default function ProductModal({ product, onClose }: ProductModalProps) {
  useModalClose(onClose);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>
          ✕
        </button>

        <div className="modal__image-wrapper">
          {product.discount && (
            <span className="modal__badge">{product.discount} грн</span>
          )}
          <img
            className="modal__image"
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="modal__info">
          <h2 className="modal__name">{product.name}</h2>
          {product.weight && (
            <span className="modal__weight">{product.weight}</span>
          )}
          <p className="modal__description">{product.description}</p>

          <div className="modal__footer">
            <div className="modal__prices">
              {product.oldPrice && (
                <span className="modal__old-price">{product.oldPrice} грн</span>
              )}
              <span className="modal__price">
                {!product.oldPrice && "Від "}
                {product.price} грн
              </span>
            </div>
            <button className="modal__button">Купити</button>
          </div>
        </div>
      </div>
    </div>
  );
}
