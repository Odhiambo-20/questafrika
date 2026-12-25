import { useState } from 'react';
import { Link, useLocation } from '../lib/navigation';
import { ChevronRight, Menu, Search, UserCircle, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'Products' | 'Solutions' | 'Industries' | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const menuContent = {
    Products: {
      heading: 'Cloud Services',
      categories: ['Creator Tools', 'Data Center', 'Embedded Systems', 'Gaming', 'Graphics Cards and Desktops', 'Laptops', 'Networking', 'Professional Workstations', 'Software', 'Tools'],
      items: [['DGX Cloud', 'AI infrastructure for robotics, automation, and intelligent operations'], ['QuestAfrika APIs', 'Connect your applications to QuestAfrika products and services'], ['Robotics Platforms', 'Deployable platforms for agricultural and industrial automation'], ['Drone Systems', 'Professional aerial systems for surveying, delivery, and inspection'], ['Solar Systems', 'Practical renewable-energy systems for homes and facilities'], ['Support Tools', 'Tools and services for reliable technology deployments']],
    },
    Solutions: {
      heading: 'Artificial Intelligence',
      categories: ['Cloud and Data Center', 'Design and Simulation', 'High-Performance Computing', 'Robotics and Edge AI', 'Autonomous Vehicles'],
      items: [['Overview', 'Add intelligence and efficiency to your business with AI and machine learning'], ['Agentic AI', 'Build AI agents designed to reason, plan, and act'], ['AI Data', 'Powering a new class of enterprise infrastructure for AI'], ['Conversational AI', 'Enables natural, personalized interactions with real-time speech AI'], ['Cybersecurity', 'AI-driven solutions to strengthen cybersecurity and AI infrastructure'], ['Data Science', 'Iterate on large datasets, deploy models more frequently, and lower total cost'], ['Inference', 'Drive breakthrough performance with AI-enabled applications and services'], ['Data Processing', 'Data engines ready for AI']],
    },
    Industries: {
      heading: 'Industries',
      categories: ['Agriculture', 'Energy', 'Manufacturing', 'Logistics', 'Construction', 'Public Infrastructure'],
      items: [['Smart Agriculture', 'Improve crop monitoring, harvesting, and farm operations'], ['Renewable Energy', 'Build cleaner, more resilient energy infrastructure'], ['Industrial Automation', 'Increase productivity with dependable robotic systems'], ['Logistics and Delivery', 'Move goods more efficiently with aerial and autonomous systems'], ['Construction and Surveying', 'Capture accurate site data and reduce operational risk'], ['Infrastructure', 'Support safer, smarter, and more sustainable public systems']],
    },
  } as const;
  const currentMenu = activeMenu ? menuContent[activeMenu] : null;

  return (
    <>
      {activeMenu && <button type="button" aria-label="Close navigation menu" className="fixed inset-0 z-40 h-full w-full cursor-default bg-black/55" onClick={() => setActiveMenu(null)} />}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-6">
          <div className="flex min-w-0 items-center gap-3">
            <BrandLogo />
          </div>

          <div className="ml-8 hidden flex-1 items-center gap-1 text-sm text-gray-300 md:flex">
            {(['Products', 'Solutions', 'Industries'] as const).map((menu) => (
              <button key={menu} type="button" onClick={() => setActiveMenu((current) => current === menu ? null : menu)} className={`relative px-4 py-6 transition hover:text-white ${activeMenu === menu ? 'text-white' : ''}`}>
                {menu}
                {activeMenu === menu && <span className="absolute inset-x-4 bottom-0 h-0.5 bg-lime-500" />}
              </button>
            ))}
            <Link to="/robots" className="ml-auto px-4 py-6 transition hover:text-white">Shop</Link>
            <Link to="/drones" className="px-4 py-6 transition hover:text-white">Drivers</Link>
            <Link to="/support" className="px-4 py-6 transition hover:text-white">Support</Link>
            <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10 hover:text-white" aria-label="Search">
              <Search className="h-5 w-5" />
            </button>
            <Link to="/login" className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10 hover:text-white" aria-label="Sign up or log in">
              <UserCircle className="h-6 w-6" />
            </Link>
          </div>

          {isHomePage && (
            <button
              className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>
      </div>

      {currentMenu && (
        <div className="absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white text-slate-900 shadow-2xl">
          <div className="mx-auto grid min-h-[430px] max-w-7xl grid-cols-[280px_1fr]">
            <div className="border-r border-slate-200 bg-slate-50 px-8 py-7">
              <p className="mb-5 border-l-4 border-lime-500 pl-3 text-sm font-bold">{currentMenu.heading}</p>
              <div className="space-y-1">
                {currentMenu.categories.map((item) => (
                  <button key={item} type="button" className="block w-full px-3 py-2.5 text-left text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-950">{item}</button>
                ))}
              </div>
            </div>
            <div className="px-8 py-7">
              <h2 className="mb-7 text-2xl font-bold">{currentMenu.heading}</h2>
              <div className="grid grid-cols-3 gap-x-10 gap-y-7">
                {currentMenu.items.map(([title, description]) => {
                  const destination = title === 'Logistics and Delivery'
                    ? '/logistics-and-delivery'
                    : '/about';
                  return (
                  <Link key={title} to={destination} onClick={() => setActiveMenu(null)} className="group">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-950">{title}<ChevronRight className="h-4 w-4 text-lime-600 transition-transform group-hover:translate-x-1" /></span>
                    <span className="mt-1 block max-w-xs text-sm leading-5 text-slate-500">{description}</span>
                  </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {isHomePage && isMenuOpen && (
        <div className="border-t border-gray-800 bg-gray-950 md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-3">
            <Link to="/robots" className="block rounded-lg px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white" onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link to="/drones" className="block rounded-lg px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white" onClick={() => setIsMenuOpen(false)}>Drivers</Link>
            <Link to="/support" className="block rounded-lg px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white" onClick={() => setIsMenuOpen(false)}>Support</Link>
            <Link to="/login" className="block rounded-lg px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white" onClick={() => setIsMenuOpen(false)}>Login</Link>
          </div>
        </div>
      )}
      </nav>
    </>
  );
}

export default Navbar;
