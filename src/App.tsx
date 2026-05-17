
import React, { useState, useEffect, useMemo } from 'react';
import { Shield, BarChart3, Map as MapIcon, Info } from 'lucide-react';
import CrimeMap from './components/CrimeMap';
import Analytics from './components/Analytics';
import FilterBar from './components/FilterBar';
import { CrimeDataService } from './services/CrimeService';
import { ICrime } from './models/Crime';
import './index.css';

const App: React.FC = () => {
  const [filteredCrimes, setFilteredCrimes] = useState<ICrime[]>([]);
  const [selectedType, setSelectedType] = useState('All');
  const [loading, setLoading] = useState(true);

  // SOLID: Dependency Injection (sort of)
  // We use the service to handle data
  const crimeService = useMemo(() => new CrimeDataService(), []);

  useEffect(() => {
    const fetchCrimes = async () => {
      setLoading(true);
      const data = await crimeService.getCrimes();
      setFilteredCrimes(data);
      setLoading(false);
    };
    fetchCrimes();
  }, [crimeService]);

  const handleTypeChange = async (type: string) => {
    setSelectedType(type);
    const filtered = await crimeService.filterCrimes(type);
    setFilteredCrimes(filtered);
  };

  return (
    <div className="layout">
      <header className="layout__header">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight">CrimeWatch Analytics</h1>
        </div>
        <p className="text-gray-400 text-sm mt-1">Interactive Crime Map & Data Analytics Portal</p>
      </header>

      <main className="layout__main">
        <section className="layout__content">
          <FilterBar selectedType={selectedType} onTypeChange={handleTypeChange} />
          
          <div className="card card--padding mb-6">
            <div className="flex items-center gap-2 mb-4">
              <MapIcon className="w-5 h-5 text-blue-600" />
              <h2 className="card__title mb-0">Live Incident Map</h2>
            </div>
            {loading ? (
              <div className="h-[500px] flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <CrimeMap crimes={filteredCrimes} />
            )}
          </div>

          <div className="card card--padding">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-blue-600" />
              <h2 className="card__title mb-0">Project Information</h2>
            </div>
            <div className="prose max-w-none text-gray-600">
              <p>This project demonstrates the application of <strong>SOLID principles</strong> and <strong>OOP</strong> in a React environment, styled using the <strong>BEM methodology</strong>.</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li><strong>S (SRP):</strong> Components and services have one clear purpose.</li>
                <li><strong>O (OCP):</strong> Crime system is extendable via interfaces.</li>
                <li><strong>L (LSP):</strong> Crime models can be substituted.</li>
                <li><strong>I (ISP):</strong> Small, focused interfaces for domain objects.</li>
                <li><strong>D (DIP):</strong> High-level logic depends on abstractions.</li>
              </ul>
            </div>
          </div>
        </section>

        <aside className="layout__sidebar">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold">Analytics Dashboard</h2>
          </div>
          
          <div className="card card--padding mb-4 bg-blue-50 border-blue-100 border">
            <div className="text-blue-800 font-semibold text-sm uppercase tracking-wider mb-1">Total Incidents</div>
            <div className="text-3xl font-bold text-blue-900">{filteredCrimes.length}</div>
            <div className="text-blue-600 text-xs mt-1">Currently shown on map</div>
          </div>

          <Analytics crimes={filteredCrimes} />
        </aside>
      </main>

      <footer className="layout__footer">
        <p>&copy; 2024 CrimeWatch Interactive Map. Built with React & BEM.</p>
      </footer>
    </div>
  );
};

export default App;
