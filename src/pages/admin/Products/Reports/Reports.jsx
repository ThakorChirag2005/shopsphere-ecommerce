import SalesChart from "../../Dashboard/SalesChart";
import TopProducts from "../../../../components/tables/TopProducts";

function Reports() {
  return (
    <section className="w-full min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-rose-950 sm:text-3xl">
          Reports
        </h1>
        <p className="mt-1 text-sm text-rose-900/60">
          Review sales performance and your best-selling products.
        </p>
      </div>
      <SalesChart />
      <TopProducts />
    </section>
  );
}

export default Reports;
