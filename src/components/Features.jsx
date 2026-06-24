import Masonry from 'react-masonry-css';

const items = [
  { id: 1, img: 'https://picsum.photos/400/600', title: 'Work 1' },
  { id: 2, img: 'https://picsum.photos/400/400', title: 'Work 2' },
  { id: 3, img: 'https://picsum.photos/400/800', title: 'Work 3' },
  { id: 4, img: 'https://picsum.photos/400/500', title: 'Work 4' },
  { id: 5, img: 'https://picsum.photos/400/700', title: 'Work 5' },
];

export default function Gallery() {
  const breakpointColumns = {
    default: 3, // Desktop pe 3
    1024: 2,    // Laptop pe 2
    640: 1      // Mobile pe 1
  };

  return (
    // Container add kiya yahan
    <div className="max-w-6xl mx-auto px-4 py-12">
      
      {/* Header section thoda clean kiya */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-black text-slate-900">Masonry Gallery</h1>
        <p className="text-slate-500 mt-2">Explore our collection of work.</p>
      </div>
      
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex gap-4 w-auto" // gap kam kiya (gap-6 se gap-4)
        columnClassName="bg-clip-padding"
      >
        {items.map((item) => (
          <div 
            key={item.id} 
            className="mb-4 bg-white p-2 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group"
          >
            {/* Image size thoda control kiya */}
            <div className="overflow-hidden rounded-lg">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <p className="px-2 py-3 font-bold text-sm text-slate-700">{item.title}</p>
          </div>
        ))}
      </Masonry>
    </div>
  );
}