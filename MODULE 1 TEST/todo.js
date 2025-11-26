import React, { useState } from "react";
import "./todo.css";
import { useNavigate } from "react-router-dom";
const Todo = () => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();
  const handleAdd = () => {
    if (!image || !name || !price || !desc) return;

    if (editId !== null) {
      const updated = list.map((item) =>
        item.id === editId ? { ...item, image, name, price, desc } : item
      );
      setList(updated);
      setEditId(null);
    } else {
      setList([...list, { id: Date.now(), image, name, price, desc }]);
    }

    setImage("");
    setName("");
    setPrice("");
    setDesc("");
  };

  const handleEdit = (id) => {
    const item = list.find((p) => p.id === id);
    setImage(item.image);
    setName(item.name);
    setPrice(item.price);
    setDesc(item.desc);
    setEditId(id);
  };

  const handleDelete = (id) => {
    setList(list.filter((p) => p.id !== id));
  };

  return (
    <div className="productContainer">
      <h2>Product Card</h2>

      {/* INPUT FORM */}
      <div className="productForm">
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>

        <button onClick={handleAdd} className="addBtn">
          {editId ? "Update Product" : "Add Product"}
        </button>
        <button className="Logout">Logout</button>
      </div>

      {/* PRODUCT CARDS */}
      <div className="productCards">
        {list.map((item) => (
          <div className="productCard" key={item.id}>
            <img src={item.image} alt="img" />

            <h3>{item.name}</h3>
            <p className="price">₹ {item.price}</p>
            <p className="desc">{item.desc}</p>

            <div className="actions">
              <button onClick={() => handleEdit(item.id)} className="editBtn">
                Edit
              </button>
              <button onClick={() => handleDelete(item.id)} className="delBtn">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
