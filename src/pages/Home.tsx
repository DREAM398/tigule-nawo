import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import SearchBar from "../components/home/SearchBar";
import Categories from "../components/home/Categories";
import Stats from "../components/home/Stats";
import FeaturedProducts from "../components/home/FeaturedProducts";

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">
        {/* HERO */}
        <section className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-6 pt-8 text-center sm:px-6 sm:pb-10 sm:pt-14">
          <span className="rounded-full bg-orange-100 px-4 py-1.5 text-xs font-semibold text-orange-600 sm:px-5 sm:py-2 sm:text-sm">
            🎓 Made for Malawian Students
          </span>

          <h1 className="mt-5 text-3xl font-black leading-tight text-gray-900 sm:mt-6 sm:text-5xl md:text-6xl">
            Buy. Sell. Save.
            <span className="block text-orange-500">
              Tigule Nawo
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 sm:mt-5 sm:text-lg sm:leading-8">
            Buy and sell phones, laptops, books, clothes, hostel items and much
            more with students across Malawi.
          </p>

          <SearchBar />

          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:justify-center sm:gap-4">
            <Link
              to="/marketplace"
              className="block w-full rounded-xl bg-orange-500 px-8 py-3 text-center font-bold text-white transition hover:bg-orange-600 sm:w-auto"
            >
              🛒 Browse Marketplace
            </Link>

            <Link
              to="/sell"
              className="block w-full rounded-xl border-2 border-orange-500 px-8 py-3 text-center font-bold text-orange-500 transition hover:bg-orange-100 sm:w-auto"
            >
              ➕ Sell an Item
            </Link>
          </div>
        </section>

        <Categories />

        <Stats />

        <FeaturedProducts />
      </main>

      <Footer />
    </>
  );
}
