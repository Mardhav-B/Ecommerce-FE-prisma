import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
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

const fetchProduct = async (id: string): Promise<Product> => {
  const response = await fetch(API_ENDPOINTS.product(id));
  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }
  return response.json();
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return <div className="loading">Loading product...</div>;
  }

  if (error) {
    return <div className="error">Error loading product: {error.message}</div>;
  }

  if (!product) {
    return <div className="error">Product not found</div>;
  }

  return (
    <div className="product-detail">
      <Link to="/" className="back-btn">
        ← Back to Products
      </Link>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img
            src={product.productImg}
            alt={product.title}
            className="product-detail-image"
          />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.title}</h1>

          <div className="product-price">
            <span className="price">${product.price}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
