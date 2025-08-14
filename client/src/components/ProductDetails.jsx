import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { decrypt } from "../utils/encryption";
import axios from "axios";

export default function ProductDetail() {
  const { source, id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/${source}-products/${id}`)
      .then((res) => {
        const decrypted = decrypt(res.data.encrypted);
        if (decrypted && typeof decrypted === "object") {
          decrypted.reviews = decrypted.reviews?.map((r) => ({
            reviewerName: r.reviewerName || "Anonymous",
            comment: r.comment || "",
            rating: r.rating || 0,
            date: new Date(r.date),
          })) || [];
          setProduct(decrypted);
        } else {
          throw new Error("Invalid decrypted data");
        }
      })
      .catch((err) => {
        console.error("Fetch failed:", err.message);
        setError("Failed to load product.");
      });
  }, [source, id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><strong>₹{product.price}</strong></p>
      <p>Category: {product.category}</p>
      <p>Stock: {product.stock}</p>

      <strong>Reviews:</strong>
      <ul>
        {product.reviews?.length ? (
          product.reviews.map((r, i) => (
            <li key={i}>
              <strong>{r.reviewerName}</strong> 
              <br />
              {r.comment} <br />
              Rating: {r.rating} / 5
            </li>
          ))
        ) : (
          <li>No reviews yet.</li>
        )}
      </ul>
    </div>
  );
}