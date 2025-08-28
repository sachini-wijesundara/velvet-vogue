export default function About() {
  return (
    <div className="container py-16 grid lg:grid-cols-2 gap-12 items-center">
      {/* Left: Text */}
      <div>
        <h1 className="text-4xl font-light tracking-widest mb-6">ABOUT</h1>
        <p className="mb-4 text-gray-700 leading-relaxed">
          At <span className="font-semibold">Velvet Vogue</span>, our story is woven with a passion for timeless fashion and a deep commitment to celebrating individuality. We believe style should be effortless, empowering, and accessible—designed for women and men who embrace both elegance and confidence in every walk of life.
        </p>
        <p className="mb-4 text-gray-700 leading-relaxed">
          Born in Sri Lanka, Velvet Vogue was envisioned as more than just a clothing label. With inspiration drawn from global fashion trends and local artistry, we blend modern silhouettes with classic touches to create versatile collections that resonate with today’s lifestyles. Each piece reflects our dedication to quality, comfort, and affordability.
        </p>
        <p className="mb-4 text-gray-700 leading-relaxed">
          Our journey is fueled by the desire to make fashion inclusive and inspiring. From chic everyday wear to statement outfits, Velvet Vogue ensures that every design adds a layer of confidence and charm to your wardrobe. With sustainability in mind, we carefully curate fabrics and styles that not only look good but feel good.
        </p>
        <p className="text-gray-700 leading-relaxed">
          At Velvet Vogue, we don’t just design clothes—we design experiences. We’re here to help you express yourself, embrace your individuality, and walk boldly in elegance, every single day.
        </p>
      </div>

      {/* Right: Image */}
      <div className="flex justify-center">
        <img
          src="/images/unisex2.png" // replace with your about page model image
          alt="Velvet Vogue Fashion"
          className="rounded-2xl shadow-lg max-h-[500px] object-cover"
        />
      </div>
    </div>
  );
}
