export default function HeroSection() {
  return (
    <section className="relative w-full h-[80vh] overflow-hidden bg-white">
      
      {/* Video Container - Isse zor zabardasti screen par fix karo */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        >
          <source 
            src="https://www.w3schools.com/howto/rain.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/60 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter">
          Scale your venture with <br />
          <span className="text-blue-600">next-gen tools.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
          Built for speed, designed for growth.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all">
          Get Started Now
        </button>
      </div>
    </section>
  );
}