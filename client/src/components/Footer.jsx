// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-ebony text-white py-6 mt-10">
      <div className="container mx-auto text-center text-sm opacity-80">
        © {new Date().getFullYear()} Velvet Vogue · Privacy · Terms
      </div>
    </footer>
  );
}
