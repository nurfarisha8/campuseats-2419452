import { useState } from "react";
import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendor(id);
  const [sortBy, setSortBy] = useState("default");

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = [...menu]
    .map((item) => ({
      ...item,
      vendorId: vendor.id,
      vendorName: vendor.name,
    }))
    .sort((a, b) => {
      if (sortBy === "price") {
        return a.price - b.price;
      }

      if (sortBy === "popularity") {
        return b.popularity - a.popularity;
      }

      return 0;
    });

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="sortBy">Sort By:</label>

        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default</option>

          <option value="price">Price Low → High</option>

          <option value="popularity">Popularity</option>
        </select>
      </div>
      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
