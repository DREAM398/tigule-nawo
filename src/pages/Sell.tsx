import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/ui/Button";

import { createProduct } from "../services/productService";
import { uploadProductImages } from "../services/storageService";
import { useProducts } from "../context/ProductContext";

type SelectedImage = {
  file: File;
  preview: string;
};

const MAX_IMAGES = 5;

export default function Sell() {
  const navigate = useNavigate();
  const { refreshProducts } = useProducts();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Phones");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);
  const [loading, setLoading] = useState(false);

  function handleImagesChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";

    if (files.length === 0) return;

    const remaining = MAX_IMAGES - selectedImages.length;

    if (files.length > remaining) {
      alert(`You can add up to ${MAX_IMAGES} photos per listing.`);
    }

    const accepted = files.slice(0, remaining).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setSelectedImages((prev) => [...prev, ...accepted]);
  }

  function removeImage(index: number) {
    setSelectedImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (selectedImages.length === 0) {
      alert("Please add at least one photo.");
      return;
    }

    try {
      setLoading(true);

      const imageUrls = await uploadProductImages(
        selectedImages.map((item) => item.file)
      );

      await createProduct({
        title,
        price: `MWK ${price}`,
        category,
        location,
        description,
        image: imageUrls[0],
        images: imageUrls,
      });

      await refreshProducts();

      alert("✅ Product published successfully!");

      navigate("/marketplace");
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to publish product.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">
        <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-16">
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:rounded-3xl sm:p-10">
            <h1 className="text-2xl font-black text-gray-900 sm:text-4xl">
              Sell an Item
            </h1>

            <p className="mt-2 text-sm text-gray-600 sm:mt-3 sm:text-base">
              Fill in the details below to list your product.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5 sm:mt-10 sm:space-y-6"
            >
              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Product Name
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Samsung A34"
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Price (MWK)
                </label>

                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="450000"
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                >
                  <option>Phones</option>
                  <option>Laptops</option>
                  <option>Books</option>
                  <option>Clothes</option>
                  <option>Furniture</option>
                  <option>Food</option>
                  <option>Housing</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Location
                </label>

                <input
                  type="text"
                  list="campus-options"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Select or type your campus"
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  required
                />

                <datalist id="campus-options">
                  <option value="LUANAR Bunda Campus" />
                  <option value="LUANAR City Campus" />
                  <option value="Chancellor College" />
                  <option value="Malawi Polytechnic (MUBAS)" />
                  <option value="Kamuzu University of Health Sciences" />
                  <option value="Mzuzu University" />
                  <option value="Malawi University of Science and Technology" />
                  <option value="Catholic University of Malawi" />
                  <option value="University of Livingstonia" />
                  <option value="DMI St. Eugene University" />
                </datalist>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Description
                </label>

                <textarea
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your product..."
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Photos ({selectedImages.length}/{MAX_IMAGES})
                </label>

                {selectedImages.length < MAX_IMAGES && (
                  <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-orange-300 bg-orange-50 p-4 text-sm font-semibold text-orange-600 transition hover:bg-orange-100 sm:text-base">
                    📷{" "}
                    {selectedImages.length === 0
                      ? "Add photos"
                      : "Add more photos"}

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImagesChange}
                      className="hidden"
                    />
                  </label>
                )}

                {selectedImages.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
                    {selectedImages.map((item, index) => (
                      <div key={item.preview} className="relative">
                        <img
                          src={item.preview}
                          alt={`Photo ${index + 1}`}
                          className="aspect-square w-full rounded-xl object-cover"
                        />

                        {index === 0 && (
                          <span className="absolute bottom-1 left-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            Cover
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label="Remove photo"
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                  Add up to {MAX_IMAGES} clear photos. The first one is your
                  cover photo.
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Uploading..."
                  : "🚀 Publish Product"}
              </Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
