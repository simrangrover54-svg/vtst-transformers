export default function Hero() {
    return (
      <section className="relative min-h-screen overflow-hidden bg-[#f8fbff]">
  
        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-right"
          style={{
            backgroundImage:
              "url('/images/hero/transformer-main.png')",
          }}
        />
  
        {/* MAIN OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8fbff] via-[#f8fbff]/88 to-white/10" />
  
        {/* EXTRA SOFT LAYER */}
        <div className="absolute inset-0 bg-white/10" />
  
        {/* BLUE GLOW */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-100/30 blur-3xl rounded-full" />
  
        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
  
          <div className="min-h-screen flex items-center">
  
            <div className="max-w-[680px] py-24">
  
              {/* TOP LABEL */}
              <p className="uppercase tracking-[0.32em] text-[11px] sm:text-xs md:text-sm font-semibold text-blue-600 mb-6">
                VTST Transformers
              </p>
  
              {/* HEADING */}
              <h1 className="font-black leading-[0.92] text-[52px] sm:text-[68px] lg:text-[92px] text-[#071326]">
  
                Precision
                <br />
  
                Engineered
                <br />
  
                <span className="text-blue-600">
                  Transformer
                </span>
  
                <br />
  
                Solutions
  
              </h1>
  
              {/* DESCRIPTION */}
              <p className="mt-8 text-slate-700 text-base sm:text-lg leading-8 sm:leading-9 max-w-[560px]">
                Manufacturing reliable distribution, industrial and power
                transformers engineered for durability, efficiency and
                long-term operational performance.
              </p>
  
              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
  
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-xl shadow-blue-200/60 hover:scale-[1.02]">
                  Explore Products
                </button>
  
                <button className="bg-white/90 backdrop-blur-md border border-slate-200 hover:bg-white text-slate-800 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:border-blue-200">
                  Contact Us
                </button>
  
              </div>
  
              {/* STATS */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-16 max-w-[560px] bg-white/45 backdrop-blur-md border border-white/40 rounded-3xl px-5 py-6 shadow-xl shadow-slate-200/30">
  
                {/* ITEM */}
                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-blue-600">
                    15+
                  </h3>
  
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-5">
                    Years Experience
                  </p>
                </div>
  
                {/* ITEM */}
                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-blue-600">
                    500+
                  </h3>
  
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-5">
                    Projects Delivered
                  </p>
                </div>
  
                {/* ITEM */}
                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-blue-600">
                    24/7
                  </h3>
  
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-5">
                    Technical Support
                  </p>
                </div>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
  
      </section>
    );
  }