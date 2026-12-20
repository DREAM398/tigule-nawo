import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useProducts } from "../context/ProductContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/ui/Button";

import {
  getProduct,
  updateProduct,
} from "../services/productService";

import { uploadProductImages } from "../services/storageService";

type SelectedImage = {
  file: File;
  preview: string;
};

const MAX_IMAGES = 5;

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshProducts } = useProducts();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newImages, setNewImages] = useState<SelectedImage[]>([]);

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const totalImages = existingImages.length + newImages.length;

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  async function loadProduct() {
    try {
      setPageLoading(true);

      const product = await getProduct(id!);

      setTitle(product.title);
      setPrice(product.price.replace("MWK ", ""));
      setCategory(product.category);
      setLocation(product.location);
      setDescription(product.description);

      const current: string[] =
        product.images && product.images.length > 0
          ? product.images
          : product.image
          ? [product.image]
          : [];

      setExistingImages(current);
    } catch (error) {
      console.error("Load Product Error:", error);
      alert("Failed to load product.");
    } finally {
      setPageLoading(false);
    }
  }

  function handleImagesChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";

    if (files.length === 0) return;

    const remaining = MAX_IMAGES - totalImages;

    if (files.length > remaining) {
      alert(`You can have up to ${MAX_IMAGES} photos per listing.`);
    }

    const accepted = files.slice(0, remaining).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setNewImages((prev) => [...prev, ...accepted]);
  }

  function removeExistingImage(index: number) {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  }

  function removeNewImage(index: number) {
    setNewImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!id) return;

    if (totalImages === 0) {
      alert("Please keep or add at least one photo.");
      return;
    }

    try {
      setLoading(true);

      let uploaded: string[] = [];

      if (newImages.length > 0) {
        uploaded = await uploadProductImages(
          newImages.map((item) => item.file)
        );
      }

      const allImages = [...existingImages, ...uploaded];

      await updateProduct(id, {
        title,
        price: `MWK ${price}`,
        category,
        location,
        description,
        image: allImages[0],
        images: allImages,
      });

      //refresh all the products 
      console.log("Refreshing products...");
      await refreshProducts();

      alert("✅ Product updated successfully!");

      navigate("/my-products");
    } catch (error: any) {
      console.error("Update Error:", error);

      alert(
        error?.message ||
        JSON.stringify(error) ||
        "Failed to update product."
      );
    } finally {
      setLoading(false);
    }
  }

  if (pageLoading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-orange-50">
          <h1 className="text-3xl font-bold">
            Loading product...
          </h1>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">
        <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-16">
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:rounded-3xl sm:p-10">

            <h1 className="text-2xl font-black sm:text-4xl">
              Edit Product
            </h1>

            <p className="mt-2 text-sm text-gray-600 sm:mt-3 sm:text-base">
              Update your product information.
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
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  placeholder="Product Name"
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
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  placeholder="450000"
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
                  required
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
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  placeholder="Select or type your campus"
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
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  placeholder="Describe your product..."
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Photos ({totalImages}/{MAX_IMAGES})
                </label>

                {totalImages > 0 && (
                  <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
                    {existingImages.map((url, index) => (
                      <div key={url} className="relative">
                        <img
                          src={url}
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
                          onClick={() => removeExistingImage(index)}
                          aria-label="Remove photo"
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    {newImages.map((item, index) => (
                      <div key={item.preview} className="relative">
                        <img
                          src={item.preview}
                          alt={`New photo ${index + 1}`}
                          className="aspect-square w-full rounded-xl object-cover"
                        />

                        {existingImages.length === 0 && index === 0 && (
                          <span className="absolute bottom-1 left-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            Cover
                          </span>
                        )}

                        <span className="absolute bottom-1 right-1 rounded-full bg-green-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          New
                        </span>

                        <button
                          type="button"
                          onClick={() => removeNewImage(index)}
                          aria-label="Remove photo"
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {totalImages < MAX_IMAGES && (
                  <label className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-orange-300 bg-orange-50 p-4 text-sm font-semibold text-orange-600 transition hover:bg-orange-100 sm:text-base">
                    📷 Add photos

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImagesChange}
                      className="hidden"
                    />
                  </label>
                )}

                <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                  Tap × to remove a photo. The first photo is your cover.
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Updating..."
                  : "💾 Save Changes"}
              </Button>

            </form>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
