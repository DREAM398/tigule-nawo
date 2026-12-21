import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import SearchBar from "../components/home/SearchBar";
import FilterBar from "../components/home/FilterBar";
import FeaturedProducts from "../components/home/FeaturedProducts";

export default function Marketplace() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">
        {/* Hero */}
        <section className="bg-orange-500 px-4 py-10 text-center text-white sm:py-14">
          <h1 className="text-3xl font-black sm:text-4xl md:text-5xl">
            Marketplace
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-orange-100 sm:text-base md:text-lg">
            Discover phones, laptops, books, clothes, food,
            furniture and many more products sold by students
            across Malawi.
          </p>
        </section>

        {/* Search + filters */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <SearchBar />

          <FilterBar />
        </section>

        {/* Listings (has its own container and padding) */}
        <FeaturedProducts />
      </main>

      <Footer />
    </>
  );
}
