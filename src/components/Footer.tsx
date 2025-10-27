const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm text-slate-400">
            <span className="text-slate-300">Developed by</span>{' '}
            <span className="text-cyan-400 font-medium">Rutul Patel & Bhavy Modi</span>{' '}
            {/* <span className="text-slate-500">|</span>{' '} */}
            {/* <span className="text-slate-300">Managed by</span>{' '} */}
            {/* <span className="text-cyan-400 font-medium">[Manager Name]</span>{' '} */}
            <span className="text-slate-500">|</span>{' '}
            <span className="text-slate-500">©2025 GDG-UVPCE. All rights reserved</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;