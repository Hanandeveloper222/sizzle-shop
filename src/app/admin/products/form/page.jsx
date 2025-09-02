"use client";
import axios from "axios";
import { CldUploadWidget } from "next-cloudinary";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Page = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    price: "",
    category: "",
    stock: "",
  });
  const [option, setOption] = useState([]);
  const [tempImages, setTempImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const catFetch = async () => {
    try {
      const res = await axios.get("/api/category");
      setOption(res.data.categories);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    catFetch();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post("/api/product", {
        ...formData,
        images: tempImages,
      });

      if (res?.data.success) {
        toast.success("Submitted successfully");
        setTimeout(() => {
          router.push("/shop");
        }, 1000);
      } else {
        toast.error("Submission failed. Please try again.");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
        <Toaster />
        <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-blue-600 font-extrabold text-3xl text-center mb-8">
            Add Product
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Name */}
            <div>
              <label htmlFor="title" className="block text-sm font-semibold mb-2">
                Product Name
              </label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="Enter product name"
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Stock */}
            <div>
              <label htmlFor="stock" className="block text-sm font-semibold mb-2">
                Stock
              </label>
              <input
                id="stock"
                type="number"
                name="stock"
                placeholder="Enter stock"
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-semibold mb-2"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Select category</option>
                {option?.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label htmlFor="price" className="block text-sm font-semibold mb-2">
                Price
              </label>
              <input
                id="price"
                type="number"
                name="price"
                placeholder="Enter price"
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="desc" className="block text-sm font-semibold mb-2">
                Description
              </label>
              <textarea
                id="desc"
                name="desc"
                placeholder="Enter description"
                onChange={handleChange}
                required
                rows={4}
                className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold mb-2">Images</label>
              <CldUploadWidget
                uploadPreset="sizzle_shop"
                onSuccess={(results) => {
                  if (results.info?.secure_url && results.event === "success") {
                    setTempImages((prev) => [
                      ...prev,
                      results.info.secure_url,
                    ]);
                  }
                }}
                options={{ multiple: true }}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={open}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
                  >
                    Upload Images
                  </button>
                )}
              </CldUploadWidget>
            </div>

            {/* Show Uploaded Images */}
            {tempImages.length > 0 && (
              <div className="flex flex-wrap gap-4 mt-4">
                {tempImages.map((img, index) => (
                  <div
                    key={index}
                    className="relative w-[120px] h-[120px] border rounded-lg overflow-hidden"
                  >
                    <img
                      src={img}
                      alt={`Uploaded ${index}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setTempImages((prev) =>
                          prev.filter((_, i) => i !== index)
                        )
                      }
                      className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded-full"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-md font-bold hover:bg-gray-800 transition"
            >
              {loading ? "Submitting..." : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Page;
