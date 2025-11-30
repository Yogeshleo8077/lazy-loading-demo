import LazyImage from "../components/LazyImage";

const products = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  // using placeholder images
  image: `https://picsum.photos/seed/product${i + 1}/300/300`,
}));

function Products() {
  return (
    <div style={{ padding: "1rem" }}>
      <h2>Products (Images Lazy Loaded)</h2>
      <p>Scroll down to see images loading only when they come into view.</p>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div key={product.id} style={{ textAlign: "center" }}>
            <LazyImage src={product.image} alt={product.name} />
            <p>{product.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
