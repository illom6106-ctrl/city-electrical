// Single place for editable business info. Everything here is demo content until the owner approves.
export const site = {
  name: 'CITY ELECTRICAL',
  location: 'Trincomalee, Sri Lanka',
  demoMode: true,
  // Temporary sample logo (NOT official). Replace the files in public/logo with the owner's real logo.
  logo: { full: 'logo/logo-dark.svg', icon: 'logo/icon.svg' },
  contact: { phone: '', whatsapp: '', email: '', address: '', hours: '' },
  intro: 'Sample text: replace with the business’s own description once the owner approves. Nothing here describes the real business’s history, team or expertise.',
  nav: [
    { label: 'Home', id: 'home' }, { label: 'About', id: 'about' }, { label: 'Products', id: 'products' },
    { label: 'Lighting', id: 'lighting' }, { label: 'Accessories', id: 'accessories' }, { label: 'Contact', id: 'contact' },
  ],
  categories: [
    { id: 'switches', title: 'Switches & Sockets', icon: 'toggle' },
    { id: 'wiring', title: 'Wiring & Cables', icon: 'cable' },
    { id: 'protection', title: 'Protection', icon: 'zap' },
    { id: 'power', title: 'Power Accessories', icon: 'plug' },
  ],
  // Sample products only: not confirmed inventory, brands or prices. image '' shows a placeholder tile.
  products: [
    { name: 'Sample Wall Switch', group: 'featured', cat: 'switches', icon: 'toggle', image: '' },
    { name: 'Sample Socket Outlet', group: 'featured', cat: 'switches', icon: 'plug', image: '' },
    { name: 'Sample Cable Roll', group: 'featured', cat: 'wiring', icon: 'cable', image: '' },
    { name: 'Sample Breaker Unit', group: 'featured', cat: 'protection', icon: 'zap', image: '' },
    { name: 'Sample Extension Board', group: 'featured', cat: 'power', icon: 'plug', image: '' },
    { name: 'Sample Surge Guard', group: 'featured', cat: 'protection', icon: 'zap', image: '' },
    { name: 'Sample LED Bulb', group: 'lighting', cat: 'lighting', icon: 'bulb', image: '' },
    { name: 'Sample Ceiling Light', group: 'lighting', cat: 'lighting', icon: 'lamp', image: '' },
    { name: 'Sample Strip Light', group: 'lighting', cat: 'lighting', icon: 'bulb', image: '' },
    { name: 'Sample Plug Adapter', group: 'accessories', cat: 'power', icon: 'plugzap', image: '' },
    { name: 'Sample Cable Clips', group: 'accessories', cat: 'wiring', icon: 'cable', image: '' },
    { name: 'Sample Insulation Tape', group: 'accessories', cat: 'wiring', icon: 'power', image: '' },
  ],
  // Editable sample points. Replace with owner-confirmed facts only.
  why: [
    { title: 'Local presence', text: 'Sample point: describe once confirmed by the owner.' },
    { title: 'Product range', text: 'Sample point: describe the real range once confirmed.' },
    { title: 'Customer support', text: 'Sample point: describe real support once confirmed.' },
  ],
};
