import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-8 pb-8 border-t border-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- GRID UTAMA --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* KOLOM 1: BRAND INFO */}
          <div className="col-span-1">
            <h2 className="text-2xl font-black tracking-tighter uppercase mb-4">
              Romantic <br /> Marder
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              "Withering Atrophies" <br />
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <Link href="#" className="w-8 h-8 flex items-center justify-center border border-gray-700 rounded-full hover:bg-white hover:text-black transition">
                {/* Instagram Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </Link>
              <Link href="#" className="w-8 h-8 flex items-center justify-center border border-gray-700 rounded-full hover:bg-white hover:text-black transition">
                {/* TikTok Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
              </Link>
            </div>
          </div>

          {/* KOLOM 2: SHOP MENU */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-100">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/shop" className="hover:text-gray-300 transition">All Products</Link></li>
              <li><Link href="/shop?category=t-shirt" className="hover:text-gray-300 transition">T-Shirts</Link></li>
              <li><Link href="/shop?category=hoodie" className="hover:text-gray-300 transition">Hoodies</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-gray-300 transition">Accessories</Link></li>
            </ul>
          </div>

          {/* KOLOM 3: CONTACT & HELP (Updated!) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-100">Contact Us</h3>
            <div className="space-y-4 text-sm text-gray-400">
              
              {/* Alamat */}
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <p>Jalan Cikutra No. 204A,<br/>Bandung, Jawa Barat 40124</p>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href="mailto:support@romanticmarder.com" className="hover:text-white transition">hello@romanticmarder.com</a>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <a href="https://wa.me/6281234567890" target="_blank" className="hover:text-white transition">+62 812-3456-7890</a>
              </div>

            </div>
            
            {/* Link Tambahan Penting */}
            <div className="mt-6 pt-6 border-t border-gray-800">
               <Link href="/track" className="text-sm font-bold text-white hover:text-gray-300 flex items-center gap-2">
                 <span>Lacak Pesanan</span>
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
               </Link>
            </div>
          </div>

          {/* KOLOM 4: NEWSLETTER */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-100">Stay Updated</h3>
            <p className="text-xs text-gray-100 mb-4">Dapatkan info drop terbaru & diskon eksklusif.</p>
            <form className="flex border-b border-gray-100 pb-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent w-full outline-none text-sm placeholder-gray-400 focus:placeholder-gray-200 text-white"
              />
              <button className="text-xs font-bold uppercase hover:text-gray-300 transition text-white">Join</button>
            </form>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {currentYear} Romantic Marder. All rights reserved.</p>
          
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}