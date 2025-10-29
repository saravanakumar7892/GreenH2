import { BatteryFull, Leaf, Flame, Droplet } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white px-6 py-10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center items-center gap-4  pt-20">
          <BatteryFull size={40} strokeWidth={2} />
          <h1 className="text-4xl font-bold text-green-600">Green Hydrogen</h1>
        </div>

        <p className="text-lg mt-8">
          Green hydrogen is a clean fuel produced through the electrolysis of water using renewable energy sources like solar and wind. It plays a crucial role in decarbonizing industries and powering sustainable energy systems.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-30">
          <div className="p-4 border border-neutral-300 rounded-lg shadow hover:shadow-lg transition">
            <Leaf className="text-green-500 mb-2" size={32} />
            <h2 className="text-xl font-semibold mb-2">Eco-Friendly</h2>
            <p>Produced using renewable energy, green hydrogen emits no carbon dioxide, helping to combat climate change.</p>
          </div>

          <div className="p-4 border border-neutral-300 rounded-lg shadow hover:shadow-lg transition">
            <Flame className="text-yellow-500 mb-2" size={32} />
            <h2 className="text-xl font-semibold mb-2">Versatile Fuel</h2>
            <p>Green hydrogen can be used in transportation, electricity generation, and industrial applications.</p>
          </div>

          <div className="p-4 border border-neutral-300 rounded-lg shadow hover:shadow-lg transition">
            <Droplet className="text-blue-500 mb-2" size={32} />
            <h2 className="text-xl font-semibold mb-2">Water-Based</h2>
            <p>It is created by splitting water (H₂O) into hydrogen and oxygen, using clean electricity and emitting only oxygen.</p>
          </div>
        </div>
      </div>
    </div>
  );
}