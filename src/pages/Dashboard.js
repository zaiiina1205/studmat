import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/");
      return;
    }
    const fetchUserItems = async () => {
      const q = query(
        collection(db, "items"),
        where("userId", "==", auth.currentUser.uid),
        orderBy("timestamp", "desc")
      );
      const snapshot = await getDocs(q);
      const list = [];
      snapshot.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));
      setItems(list);
    };
    fetchUserItems();
  }, [navigate]);

  return (
    <div>
      <h2>Your Posts</h2>
      <button onClick={() => navigate("/post-item")}>Post New Item</button>
      {items.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.image && <img src={item.image} alt={item.title} width="150" />}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
