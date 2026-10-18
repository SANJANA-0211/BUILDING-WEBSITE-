import React, { useState } from 'react';
import { PageView, CartItem } from './types';
import { PRODUCTS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BulkOrdersView } from './components/BulkOrdersView';
import { HomeView } from './components/HomeView';
import { ProductsView } from './components/ProductsView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { RateCardModal } from './components/RateCardModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('bulk-orders-for-gyms');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [whatsAppTopic, setWhatsAppTopic] = useState<'wholesale' | 'sample' | 'urgent' | 'general'>('wholesale');
  const [whatsAppGymName, setWhatsAppGymName] = useState('');
  const [isRateCardOpen, setIsRateCardOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cart state initialized with 1 item so users can immediately test the drawer and checkout
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'belgian-dark-chocolate-12',
      productId: 'belgian-dark-chocolate',
      name: 'Belgian Dark Chocolate Fudge Crisp',
      boxFormat: '12',
      price: 1399,
      quantity: 1,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDFxP2-0V9l7U5aXb6eFvN34g25K1p9y_81p4rM4p4oXy2b3uBwzVpS2j_sM5Z8kR4e4f7j3c3b0y2s-84j=s800',
    },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleAddToCart = (productId: string, boxFormat: '6' | '12') => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const price = boxFormat === '12' ? product.prices.boxOf12 : product.prices.boxOf6;
    const itemKey = `${product.id}-${boxFormat}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.id === itemKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: itemKey,
          productId: product.id,
          name: product.name,
          boxFormat,
          price,
          quantity: 1,
          image: product.image,
        },
      ];
    });

    showToast(`Added ${product.name} (Box of ${boxFormat}) to Bag!`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from bag');
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast('Shopping bag cleared');
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleOpenWhatsAppModal = (
    topic: 'wholesale' | 'sample' | 'urgent' | 'general' = 'wholesale',
    gymName: string = ''
  ) => {
    setWhatsAppTopic(topic);
    setWhatsAppGymName(gymName);
    setIsWhatsAppModalOpen(true);
  };

  const handleSelectTierFromRateCard = (tierId: string) => {
    setIsRateCardOpen(false);
    setCurrentPage('bulk-orders-for-gyms');
    setTimeout(() => {
      const formEl = document.getElementById('partner-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f5] text-[#1c1c1a] font-sans antialiased selection:bg-[#ff5e15] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#2a170f] text-white shadow-2xl border border-[#ff5e15]/40 text-xs font-semibold">
            <span className="material-symbols-outlined text-[#ff5e15] text-[18px]">
              check_circle
            </span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Header */}
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWhatsApp={() => handleOpenWhatsAppModal('general')}
      />

      {/* Main View Switcher */}
      <main className="flex-1 w-full flex flex-col">
        {currentPage === 'bulk-orders-for-gyms' && (
          <BulkOrdersView
            onOpenWhatsApp={(topic, gym) => handleOpenWhatsAppModal(topic || 'wholesale', gym || '')}
            onOpenRateCard={() => setIsRateCardOpen(true)}
          />
        )}
        {currentPage === 'home' && (
          <HomeView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddToCart={handleAddToCart}
            onOpenWhatsApp={() => handleOpenWhatsAppModal('general')}
          />
        )}
        {currentPage === 'products-and-nutrition' && (
          <ProductsView
            onAddToCart={handleAddToCart}
            onOpenWhatsApp={() => handleOpenWhatsAppModal('general')}
          />
        )}
        {currentPage === 'about-founder' && (
          <AboutView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenWhatsApp={() => handleOpenWhatsAppModal('general')}
          />
        )}
        {currentPage === 'contact' && (
          <ContactView
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenWhatsApp={(topic) => handleOpenWhatsAppModal(topic || 'general')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modals & Slide-Overs */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        defaultTopic={whatsAppTopic}
        gymName={whatsAppGymName}
      />

      <RateCardModal
        isOpen={isRateCardOpen}
        onClose={() => setIsRateCardOpen(false)}
        onSelectTier={handleSelectTierFromRateCard}
      />

      {/* Floating Action Button for WhatsApp Order (Mobile & Desktop) */}
      <div className="fixed bottom-6 right-5 z-40 flex items-center group">
        <button
          onClick={() => handleOpenWhatsAppModal('wholesale')}
          className="relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-white/80"
          title="Order directly on WhatsApp"
          aria-label="Order on WhatsApp"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span className="hidden sm:inline font-bold text-xs uppercase tracking-wider">
            Order on WhatsApp
          </span>
          <span className="sm:hidden font-bold text-xs uppercase tracking-wider">
            WhatsApp
          </span>
        </button>
      </div>

      {/* Mobile Bottom Quick-Access Bar (Fixed on mobile screens < 640px) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#2a170f]/95 backdrop-blur-md border-t border-[#ff5e15]/20 px-3 py-2.5 flex items-center justify-between text-white shadow-2xl">
        <button
          onClick={() => {
            setCurrentPage('bulk-orders-for-gyms');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
            currentPage === 'bulk-orders-for-gyms' ? 'text-[#ff5e15] font-bold' : 'text-[#e2bfb2] hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">fitness_center</span>
          <span className="text-[10px] uppercase font-bold tracking-tight">Gym Bulk</span>
        </button>

        <button
          onClick={() => {
            if (currentPage !== 'bulk-orders-for-gyms') {
              setCurrentPage('bulk-orders-for-gyms');
            }
            setTimeout(() => {
              const el = document.getElementById('partner-form');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[#e2bfb2] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">description</span>
          <span className="text-[10px] uppercase font-bold tracking-tight">Sample Form</span>
        </button>

        <button
          onClick={() => handleOpenWhatsAppModal('wholesale')}
          className="flex flex-col items-center justify-center flex-1 py-1 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">chat</span>
          <span className="text-[10px] uppercase font-bold tracking-tight">WA Order</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[#e2bfb2] hover:text-white relative transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-1/4 w-4 h-4 rounded-full bg-[#ff5e15] text-white text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] uppercase font-bold tracking-tight">Bag</span>
        </button>
      </div>
    </div>
  );
}
