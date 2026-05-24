import { supabase } from "@/lib/supabase";

export default async function Home() {

  const { data, error } = await supabase
    .from("items")
    .select("*");

  console.log(data);
  console.log(error);

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        TinyLoop
      </h1>

      <div className="flex gap-6 flex-wrap">

        {data?.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded w-72 shadow"
          >

            <img
              src={item.image_url}
              alt={item.title}
              className="w-full h-48 object-cover rounded mb-4"
            />

            <h2 className="text-xl font-semibold">
              {item.title}
            </h2>

            <p className="text-gray-600">
              ${item.price}
            </p>

          </div>
        ))}

      </div>
    </main>
  );
}