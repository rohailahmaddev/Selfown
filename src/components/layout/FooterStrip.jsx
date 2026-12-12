export const FooterStrip = () => (
  <section className="container footer_bg flex items-center justify-center">
    <div className="w-[85%] flex flex-wrap gap-2 justify-between py-5 text-gray-400 text-sm md:text-base">
      <p>© {new Date().getFullYear()} Rohail Ahmad. All rights reserved.</p>
      <p className="text-blue-400">Available for agency partnerships</p>
    </div>
  </section>
);
