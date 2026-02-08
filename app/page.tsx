"use client";

export default function Home() {
    return (
        <main className="min-h-screen bg-black text-white p-8">
            <h1 className="text-4xl font-bold">Money Guardian</h1>
            <p className="text-gray-400 mt-4">AI Financial Protection</p>

            <button
                onClick={async () => {
                    const res = await fetch('/api/analyze', { method: 'POST' });
                    const data = await res.json();
                    console.log(data);
                    alert(`Found ${data.subscriptions?.length} subscriptions!`);
                }}
                className="mt-8 bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700"
            >
                Analyze Subscriptions
            </button>
        </main>
    );
}