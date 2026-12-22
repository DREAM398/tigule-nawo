import { useProducts } from "../../context/ProductContext";

const filters = [
  "All",
  "Phones",
  "Laptops",
  "Books",
  "Clothes",
  "Food",
  "Furniture",
  "Housing",
];

export default function FilterBar() {
  const { selectedCategory, setSelectedCategory } = useProducts();

  return (
    <div className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:mt-6 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
      {filters.map((name) => {
        const active = selectedCategory === name;

        return (
          <button
            key={name}
            onClick={() => setSelectedCategory(name)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition sm:px-5 sm:py-2 sm:text-base ${
              active
                ? "bg-orange-500 text-white"
                : "bg-white text-gray-800 shadow hover:bg-orange-100"
            }`}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}
