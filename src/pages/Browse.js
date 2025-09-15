import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

function Browse() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const q = query(collection(db, "items"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const list = [];
      snapshot.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));
      setItems(list);
    };
    fetchItems();
  }, []);

  return (
    <div>
      <h2>Available Materials</h2>
      {items.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.image && <img src={item.image} alt={item.title} width="150" />}
          <p>Contact: {item.userId}</p>
        </div>
      ))}
    </div>
  );
}

export default Browse;
