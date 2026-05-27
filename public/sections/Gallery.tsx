export default function Gallery() {
    return (
      <section className="py-32 bg-[#f8fbff]">
  
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-5xl font-bold text-slate-900 mb-16">
            Gallery
          </h2>
  
          <div className="grid md:grid-cols-3 gap-6">
  
            <div className="h-72 bg-white rounded-3xl" />
  
            <div className="h-72 bg-white rounded-3xl" />
  
            <div className="h-72 bg-white rounded-3xl" />
  
          </div>
  
        </div>
  
      </section>
    );
  }