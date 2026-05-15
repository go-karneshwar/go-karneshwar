export default function HomePage() {
    const sections = [
        {
            title: 'Luxury Mountain Retreats',
            desc: 'Stay amidst the untouched Himalayan beauty with curated comfort.',
        },
        {
            title: 'Experiences & Adventures',
            desc: 'Treks, local exploration, wellness, and nature-driven escapes.',
        },
        {
            title: 'Authentic Himalayan Hospitality',
            desc: 'Personalized experiences inspired by Uttarakhand’s culture.',
        },
    ];

    return (
        <main className="min-h-screen bg-white text-neutral-900">
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b px-8 py-5 flex justify-between items-center">
                <h1 className="text-2xl font-bold tracking-wide">Go Karneshwar</h1>
                <button className="bg-black text-white px-6 py-3 rounded-2xl">Book Now</button>
            </nav>

            <section
                className="h-screen flex flex-col justify-center items-center text-center px-8 bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
                }}
            >
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 text-white max-w-5xl">
                    <h2 className="text-7xl font-bold mb-6">Go Karneshwar</h2>
                    <p className="text-2xl mb-8">Experience the serenity of the Himalayas</p>
                    <button className="bg-white text-black px-10 py-5 rounded-2xl font-semibold">
                        Discover More
                    </button>
                </div>
            </section>

            <section className="py-28 px-8 max-w-7xl mx-auto text-center">
                <h3 className="text-5xl font-bold mb-16">Our Signature Experiences</h3>
                <div className="grid md:grid-cols-3 gap-10">
                    {sections.map((item) => (
                        <div key={item.title} className="rounded-3xl shadow-xl overflow-hidden bg-white">
                            <div className="h-80 bg-neutral-200" />
                            <div className="p-8">
                                <h4 className="text-2xl font-semibold mb-4">{item.title}</h4>
                                <p className="text-neutral-600">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-28 bg-neutral-100 px-8 text-center">
                <h3 className="text-5xl font-bold mb-8">Gallery</h3>
                <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {[1,2,3,4].map((i)=>(<div key={i} className="h-72 bg-neutral-300 rounded-3xl"/>))}
                </div>
            </section>

            <section className="py-28 px-8 max-w-5xl mx-auto text-center">
                <h3 className="text-5xl font-bold mb-8">Why Choose Go Karneshwar</h3>
                <p className="text-xl text-neutral-600 leading-relaxed">
                    Crafted luxury experiences designed to reconnect you with nature, peace,
                    and the timeless beauty of Uttarakhand.
                </p>
            </section>

            <section className="py-28 bg-black text-white text-center px-8">
                <h3 className="text-5xl font-bold mb-6">Ready For Your Escape?</h3>
                <p className="text-xl mb-10">Book your Himalayan experience today.</p>
                <button className="bg-white text-black px-10 py-5 rounded-2xl font-semibold">
                    Contact Us
                </button>
            </section>
        </main>
    );
}
