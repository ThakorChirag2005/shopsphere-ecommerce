import { Link } from "react-router-dom";
import { getStoreProducts } from "../../../data/products";

function AdminProducts() {
  const products = getStoreProducts();

  return (
    <section className="w-full min-w-0 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-rose-950 sm:text-3xl">
            Products
          </h1>
          <p className="mt-1 text-sm text-rose-900/60">
            Review the products available in your store.
          </p>
        </div>
        <Link
          to="/admin/inventory"
          className="inline-flex min-h-10 items-center rounded-lg bg-rose-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-950"
        >
          Manage inventory
        </Link>
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-rose-100/80 bg-white/90 shadow-sm shadow-rose-100/70">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b border-rose-100 text-xs text-slate-400">
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-rose-50 last:border-0"
              >
                <td className="px-4 py-4 text-sm font-semibold text-rose-900">
                  {product.name}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {product.category}
                </td>
                <td className="px-4 py-4 text-sm text-slate-700">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-4 text-sm text-slate-700">
                  {Number(product.stock || 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminProducts;
