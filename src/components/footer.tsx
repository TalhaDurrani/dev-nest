
export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 bg-blue-600 rounded flex items-center justify-center">
            <span className="font-bold text-white text-[10px]">X</span>
          </div>
          <span className="font-headline font-bold tracking-tighter text-white">XTRACT AI</span>
        </div>
        
        <div className="flex items-center gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>

        <div className="text-sm text-white/20">
          © 2024 Xtract AI Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
