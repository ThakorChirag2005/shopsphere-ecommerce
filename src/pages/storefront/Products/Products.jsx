import { useContext } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CartContext } from "../../../context/CartContextValue";
import { WishlistContext } from "../../../context/WishlistContextValue";
import { getStoreProducts } from "../../../data/products";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useContext(CartContext);
  const { wishlistItems, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);
  const products = getStoreProducts();
  const categories = [...new Set(products.map((product) => product.category))];
  const selectedCategory = searchParams.get("category") || "";
  const visibleProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  function handleCategoryChange(event) {
    const category = event.target.value;
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  }

  return (
    <main className="mx-auto w-full max-w-[1280px] px-5 py-10 sm:px-8 lg:py-16">
      <div className="section-heading">
        <div>
          <p className="editorial-eyebrow">
            <span />
            The ShopSphere collection
          </p>
          <h1>Thoughtful finds for every day.</h1>
        </div>
        <label className="flex items-center gap-3 text-sm text-slate-600">
          Category
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="min-h-10 rounded-lg border border-slate-200 bg-white px-3 text-slate-800"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visibleProducts.length ? (
        <div className="featured-grid">
          {visibleProducts.map((product) => {
            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id
            );
            const isOutOfStock = Number(product.stock || 0) <= 0;

            return (
              <article className="product-card" key={product.id}>
                <Link
                  className="product-card__image-link"
                  to={`/products/${product.id}`}
                  aria-label={`View ${product.name}`}
                >
                  {product.image ? (
                    <img
                      className="product-card__image"
                      src={product.image}
                      alt={product.name}
                    />
                  ) : (
                    <span className="featured-card__no-image">No image</span>
                  )}
                </Link>
                <div className="product-card__content">
                  <p className="product-card__category">{product.category}</p>
                  <h2 className="product-card__name">{product.name}</h2>
                  <div className="product-card__details">
                    <p className="product-card__price">₹{product.price}</p>
                    <p className="product-card__rating">
                      <span aria-hidden="true">★</span> {product.rating}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="product-card__add"
                    onClick={() => addToCart(product)}
                    disabled={isOutOfStock}
                  >
                    {isOutOfStock ? "Out of stock" : "Add to cart"}
                  </button>
                  <button
                    type="button"
                    className={`product-card__wishlist${
                      isWishlisted ? " product-card__wishlist--active" : ""
                    }`}
                    onClick={() =>
                      isWishlisted
                        ? removeFromWishlist(product.id)
                        : addToWishlist(product)
                    }
                    aria-pressed={isWishlisted}
                  >
                    {isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="py-12 text-center text-slate-600">
          No products found in this category.
        </p>
      )}
    </main>
  );
}

export default Products;
