const items = [
  { title: "Free Shipping Island-wide", text: "Over LKR 7,500" },
  { title: "Returns & Exchange", text: "Easy 7-day exchanges" },
  { title: "Guaranteed Comfort, Quality", text: "Made to fit you" },
];

export default function FeaturesStrip(){
  return (
    <div className="bg-white border-y">
      <div className="container mx-auto px-4 py-6 grid md:grid-cols-3 gap-6 text-center text-sm">
        {items.map(x=>(
          <div key={x.title}>
            <div className="font-bold">{x.title}</div>
            <div className="opacity-70">{x.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
