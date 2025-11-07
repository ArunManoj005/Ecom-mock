import { useState } from "react";
import axios from "axios";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  // ✅ Upload image to Cloudinary
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setImage(res.data.url); // Cloudinary URL
      setUploading(false);
    } catch (err) {
      console.error(err);
      alert("Image upload failed");
      setUploading(false);
    }
  };

  // ✅ Add product to MongoDB
  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/products", { name, price, image });
      alert("✅ Product added!");
      setName("");
      setPrice("");
      setImage("");
      setPreview(null);
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Admin — Add Product</h1>

      <form onSubmit={addProduct} className="bg-white p-6 rounded-xl shadow-md w-96">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
          required
        />

        {/* ✅ Image Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full border p-2 mb-4 rounded"
        />
        {uploading && <p className="text-blue-500 mb-2">Uploading image...</p>}
        {preview && (
          <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded mb-4 mx-auto" />
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
