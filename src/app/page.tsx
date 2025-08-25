import CopingStrategiesClient from "./coping-strategies/coping-strategies-client";

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <main className="flex-1 flex items-center justify-center p-4">
        <CopingStrategiesClient />
      </main>
    </div>
  );
}
