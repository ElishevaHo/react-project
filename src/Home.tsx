// // src/Home.tsx
// import React from "react";

// const Home: React.FC = () => {
//   return (
//     <div>
//       <h1>Welcome to LearnIt!</h1>
//       <p>התחברת בהצלחה!</p>
//     </div>
//   );
// };

// export default Home;



import React, { useEffect, useState } from "react";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

interface Review {
  id: number;
  productId: number;
  userId: number;
  comment: string;
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const productsRes = await axios.get<Product[]>("http://localhost:3001/products");
      const reviewsRes = await axios.get<Review[]>("http://localhost:3001/reviews");

      setProducts(productsRes.data);
      setReviews(reviewsRes.data);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>ברוכים הבאים ל-LearnIt</h1>
      {products.map(product => (
        <div key={product.id} style={{ marginBottom: 20, border: "1px solid gray", padding: 10 }}>
          <h3>{product.name} - {product.category}</h3>
          <p>מחיר: {product.price}₪</p>
          <h4>חוות דעת:</h4>
          <ul>
            {reviews.filter(r => r.productId === product.id).map(r => (
              <li key={r.id}>{r.comment}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Home;
