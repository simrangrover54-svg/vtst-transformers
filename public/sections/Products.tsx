export default function Products() {
    return (
      <section className="py-32 bg-[#f8fbff]">
  
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-5xl font-bold text-slate-900 mb-16">
            Our Products
          </h2>
  
          <div className="grid md:grid-cols-3 gap-8">
  
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              Distribution Transformer
            </div>
  
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              Power Transformer
            </div>
  
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              Compact Substation
            </div>
  
          </div>
  
        </div>
  
      </section>
    );
  }