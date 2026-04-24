export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute z-0 min-w-full min-h-full object-cover opacity-50"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-futuristic-technology-background-with-lines-and-dots-31513-large.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 z-10"></div>

      <div className="relative z-20 p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl text-center max-w-xl transition-transform hover:scale-105 duration-500">
        <div className="mb-6 text-5xl text-red-600 animate-pulse">🎯</div>
        <h1 className="text-6xl font-black italic tracking-tighter mb-4 uppercase">
          SAMY <span className="text-red-600">PROD</span>
        </h1>
        <p className="text-gray-400 tracking-[0.4em] text-xs mb-8 uppercase">Designer & Gamer Artist</p>
        <div className="flex flex-col md:flex-row gap-4">
          <a href="#" className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition shadow-lg">MES MONTAGES</a>
          <a href="#" className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl transition border border-white/10">DISCORD</a>
        </div>
      </div>
    </main>
  );
}
