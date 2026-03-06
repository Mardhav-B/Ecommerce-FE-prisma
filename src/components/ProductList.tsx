import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { API_ENDPOINTS } from "../config/api";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  productImg: string;
  createdAt: string;
  updatedAt: string;
}

const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(API_ENDPOINTS.products);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  console.log('fetched products:', data);
  return data;
};

const ProductList = () => {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">Error loading products: {error.message}</div>;
  }

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products-grid">
        {products?.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.productImg}
              alt={product.title}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-price">${product.price}</p>
              <Link to={`/product/${product.id}`} className="view-details-btn">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
