export default function Stats() {
  const highlights = [
    { title: "Free", label: "To use" },
    { title: "LUANAR", label: "Made for students" },
    { title: "Chat", label: "Directly with sellers" },
    { title: "24/7", label: "Marketplace" },
  ];

  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:mt-20 sm:px-6">
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-orange-500 p-5 text-center text-white sm:gap-8 sm:rounded-3xl sm:p-10 md:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title}>
            <h2 className="text-2xl font-black sm:text-4xl">{item.title}</h2>
            <p className="text-xs sm:text-base">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
