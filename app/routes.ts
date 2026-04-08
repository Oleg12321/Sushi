import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/Home/home.tsx", [
    index("routes/Home/homeIndex.tsx"),
    route("product/:id", "routes/ProductModalPage/ProductModalPage.tsx"),
  ]),
  route("set-week", "routes/SetWeekPage/setWeekPage.tsx"),
  route("pickup-discount", "routes/PickupDiscountPage/pickupDiscountPage.tsx"),
  route("birthday-gift", "routes/BirthdayGiftPage/BirthdayGiftPage.tsx"),
  route("about", "routes/About/about.tsx"),
  route("delivery", "routes/Delivery/delivery.tsx"),
  route("privacy", "routes/Privacy/privacy.tsx"),
  route("sitemap", "routes/Sitemap/sitemap.tsx"),
  route("public-offer", "routes/PublicOfferPage/publicOfferPage.tsx"),
  route("contact-us", "routes/ContactUs/contactUs.tsx"),
] satisfies RouteConfig;
