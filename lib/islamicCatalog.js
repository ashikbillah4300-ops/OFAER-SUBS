// Re-export Subscription Catalog under legacy Islamic catalog symbol names
// so all existing routes (/api/products, /shop, /categories, /search, etc.) work seamlessly.

export {
  SUBSCRIPTION_CATEGORIES as ISLAMIC_CATEGORIES,
  SUBSCRIPTION_PRODUCTS as ISLAMIC_PRODUCTS,
  getSubscriptionCategoryBySlug as getIslamicCategoryBySlug,
  getSubscriptionProductsByCategory as getIslamicProductsByCategory,
  getSubscriptionProductBySlug as getIslamicProductBySlug,
  getFeaturedSubscriptions as getFeaturedIslamicProducts,
  getNewArrivalSubscriptions as getNewArrivalIslamicProducts,
  getBestSellerSubscriptions as getBestSellerIslamicProducts,
} from './subscriptionCatalog';
