import Header from "../components/subs/Header";

export default function HomePage() {
  return (
    <section className="flex flex-col gap-7 py-5 px-3 md:px-6">
      <Header title="Overview" subtitle="Here’s your fraud monitoring overview for today." />
        
    </section>
  );
}