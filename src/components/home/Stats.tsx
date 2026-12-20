const stats = [
  { value: "Free", label: "To use" },
  { value: "LUANAR", label: "Made for students" },
  { value: "Chat", label: "Directly with sellers" },
  { value: "24/7", label: "Marketplace" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="grid grid-cols-2 gap-5 rounded-2xl bg-orange-500 px-4 py-6 text-center text-white sm:gap-8 sm:rounded-3xl sm:px-10 sm:py-10 md:grid-cols-4">
        {stats.map((item) => (
          <div key={item.value}>
            <h2 className="text-2xl font-black sm:text-4xl">
              {item.value}
            </h2>
            <p className="mt-1 text-xs sm:text-base">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
