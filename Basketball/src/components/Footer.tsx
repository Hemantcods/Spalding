export function Footer() {
  return (
    <footer className="bg-transparent text-white py-24 px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <div className="font-display text-4xl tracking-tighter mb-8">SPALDING</div>
            <div className="grid grid-cols-2 gap-12 text-sm uppercase tracking-widest text-white/40">
              <div className="space-y-4">
                <a href="#" className="block hover:text-white transition-colors">Instagram</a>
                <a href="#" className="block hover:text-white transition-colors">Twitter</a>
                <a href="#" className="block hover:text-white transition-colors">Facebook</a>
              </div>
              <div className="space-y-4">
                <a href="#" className="block hover:text-white transition-colors">Privacy</a>
                <a href="#" className="block hover:text-white transition-colors">Terms</a>
                <a href="#" className="block hover:text-white transition-colors">Support</a>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.3em] text-white/20 mb-4">Est. 1876</p>
            <p className="text-sm text-white/40">© 2026 Spalding Inc. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
