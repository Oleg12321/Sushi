import "./PromotionPage.css";

interface PromotionPageProps {
  imageUrl: string;
  alt: string;
  title: string;
  children?: React.ReactNode;
}

export default function PromotionPage({
  imageUrl,
  alt,
  title,
  children,
}: PromotionPageProps) {
  return (
    <div className="promotion-page">
      <img
        className="promotion-page__image"
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
      />
      <h1 className="promotion-page__title">{title}</h1>
      {children}
    </div>
  );
}
