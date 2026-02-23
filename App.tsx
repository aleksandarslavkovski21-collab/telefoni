
import React, { useState, useMemo, useEffect } from 'react';
import { PhoneModel, Filters, AppConfig } from './types';
import { getAllPhones, INITIAL_CONFIG } from './data';
import CatalogView from './components/CatalogView';
import DetailView from './components/DetailView';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [phones, setPhones] = useState<PhoneModel[]>([]);
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [isLoading, setIsLoading] = useState(true);

  const [currentView, setCurrentView] = useState<'catalog' | 'detail' | 'dashboard'>('catalog');
  const [selectedPhoneId, setSelectedPhoneId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('pcp_dark_mode');
    return saved === 'true';
  });
  
  const [filters, setFilters] = useState<Filters>({
    brand: "",
    ram: "",
    storage: "",
    condition: "",
    priceMax: 150000, 
    searchQuery: ""
  });

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data');
        const data = await res.json();
        
        if (data.phones && data.phones.length > 0) {
          setPhones(data.phones);
        } else {
          setPhones(getAllPhones());
        }

        if (data.config) {
          setConfig({
            ...INITIAL_CONFIG,
            ...data.config,
            specTypes: data.config.specTypes || INITIAL_CONFIG.specTypes
          });
        }
      } catch (e) {
        console.error('Failed to fetch data', e);
        setPhones(getAllPhones());
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Save phones when changed
  useEffect(() => {
    if (isLoading) return;
    const savePhones = async () => {
      try {
        await fetch('/api/phones', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(phones)
        });
      } catch (e) {
        console.error('Failed to save phones', e);
      }
    };
    savePhones();
  }, [phones, isLoading]);

  // Save config when changed
  useEffect(() => {
    if (isLoading) return;
    const saveConfig = async () => {
      try {
        await fetch('/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config)
        });
      } catch (e) {
        console.error('Failed to save config', e);
      }
    };
    saveConfig();
  }, [config, isLoading]);

  useEffect(() => {
    localStorage.setItem('pcp_dark_mode', isDarkMode.toString());
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/phone/')) {
        setSelectedPhoneId(hash.replace('#/phone/', ''));
        setCurrentView('detail');
      } else if (hash === '#/dashboard') {
        setCurrentView('dashboard');
        setSelectedPhoneId(null);
      } else {
        setCurrentView('catalog');
        setSelectedPhoneId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const filteredPhones = useMemo(() => {
    return phones.filter(p => {
      const priceNum = typeof p.price === 'string' ? parseFloat(p.price) : p.price;
      const matchesBrand = !filters.brand || p.brand === filters.brand;
      const matchesRam = !filters.ram || p.ram === filters.ram;
      const matchesStorage = !filters.storage || p.storage === filters.storage;
      const matchesCondition = !filters.condition || p.condition === filters.condition;
      const matchesPrice = priceNum <= filters.priceMax;
      const matchesSearch = !filters.searchQuery || 
        `${p.brand} ${p.model}`.toLowerCase().includes(filters.searchQuery.toLowerCase());
      
      return matchesBrand && matchesRam && matchesStorage && matchesCondition && matchesPrice && matchesSearch;
    });
  }, [phones, filters]);

  const selectedPhone = useMemo(() => 
    phones.find(p => p.id === selectedPhoneId) || null
  , [phones, selectedPhoneId]);

  const handleSelectPhone = (id: string) => {
    window.location.hash = `#/phone/${id}`;
  };

  const handleBack = () => {
    window.location.hash = "";
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Се вчитува...</div>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard 
          phones={phones} 
          onUpdate={setPhones} 
          config={config} 
          onConfigUpdate={setConfig} 
        />;
      case 'detail':
        return selectedPhone ? <DetailView phone={selectedPhone} onBack={handleBack} config={config} /> : null;
      default:
        return <CatalogView 
          phones={filteredPhones} 
          filters={filters} 
          setFilters={setFilters} 
          onSelectPhone={handleSelectPhone}
          allPhones={phones}
          config={config}
        />;
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-brand-babyblue text-slate-900'} selection:bg-blue-200 selection:text-blue-900 transition-colors duration-500`}>
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
