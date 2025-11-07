import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { 
  Search, 
  Settings, 
  LogOut, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft, 
  TrendingUp,
  BarChart3,
  Globe,
  Building2,
  Menu,
  X,
  ArrowLeft
} from 'lucide-react';
import { 
  selectUser, 
  selectUserFullName, 
  selectUserEmail,
  selectIsAuthenticated,
  logoutUser,
  getUserInfo
} from '../../store/userSlice.jsx';
import MarketService from '../../bridge/MarketService.jsx'; // Adjust import path as needed

// General Display Component for Stock Details
const StockDisplayComponent = ({ stockData, onBack }) => {
  if (!stockData) return null;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{stockData.name}</h1>
            <p className="text-gray-500">Stock ID: {stockData.id}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Live
          </span>
        </div>
      </div>

      {/* Stock Display Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Price Chart Placeholder */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Price Chart</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-2 text-blue-400" />
              <p className="text-gray-600">Chart data for {stockData.name}</p>
            </div>
          </div>
        </div>

        {/* Stock Info */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Stock Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Current Price</p>
                <p className="text-2xl font-bold text-green-600">$124.50</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Change</p>
                <p className="text-xl font-semibold text-green-600">+2.34 (1.9%)</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Volume</p>
                <p className="text-lg font-medium text-gray-800">1.2M</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Market Cap</p>
                <p className="text-lg font-medium text-gray-800">$45.6B</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Last Trade</span>
                <span className="font-medium">$124.50</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Day High</span>
                <span className="font-medium">$126.75</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Day Low</span>
                <span className="font-medium">$122.10</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const userFullName = useSelector(selectUserFullName);
  const userEmail = useSelector(selectUserEmail);
  
  const [marketData, setMarketData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCountries, setExpandedCountries] = useState(new Set([1]));
  const [expandedMarkets, setExpandedMarkets] = useState(new Set([1]));
  const [filteredData, setFilteredData] = useState([]);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  useEffect(() => {
    fetchMarketData();
  }, []);

  useEffect(() => {
    filterData();
  }, [searchTerm, marketData]);
  // Replace the useEffect auth check section in your Dashboard component with this:

useEffect(() => {
  const checkAuth = async () => {
    // If we have a persisted auth state, verify it's still valid
    if (isAuthenticated && user) {
      try {
        // Optionally verify the session is still valid with the backend
        await dispatch(getUserInfo()).unwrap();
      } catch (error) {
        // Session expired or invalid, clear state and redirect
        console.error('Session validation failed:', error);
        dispatch(logoutUser());
        navigate('/login', { replace: true });
      }
    } else {
      // No auth state, redirect to login
      navigate('/login', { replace: true });
    }
  };
  
  checkAuth();
}, [dispatch, navigate]); // Remove isAuthenticated and user from dependencies

// Remove the second useEffect that redirects based on isAuthenticated
// It's redundant and causes issues
useEffect(() => {
  if (!isAuthenticated) {
    navigate('/login', { replace: true });
  }
}, [isAuthenticated, navigate]);
  const fetchMarketData = async () => {
  try {
    setLoading(true);
    const data = await MarketService.all();
    setMarketData(data);
    setFilteredData(data);
  } catch (error) {
    console.error('Error fetching market data:', error);
    // If unauthorized, dispatch logout which will trigger redirect via useEffect
    if (error.response?.status === 401 || error.response?.status === 403) {
      dispatch(logoutUser());
    }
  } finally {
    setLoading(false);
  }
};
  const filterData = () => {
    if (!searchTerm.trim()) {
      setFilteredData(marketData);
      return;
    }

    const searchLower = searchTerm.toLowerCase();
    let hasResults = false;
    const newExpandedCountries = new Set();
    const newExpandedMarkets = new Set();

    const filtered = marketData.map(country => {
      const filteredMarkets = country.markets.map(market => {
        const filteredStocks = market.stocks.filter(stock => 
          stock.name.toLowerCase().includes(searchLower)
        );
        
        if (filteredStocks.length > 0) {
          hasResults = true;
          newExpandedCountries.add(country.id);
          newExpandedMarkets.add(market.id);
        }

        return {
          ...market,
          stocks: filteredStocks
        };
      }).filter(market => market.stocks.length > 0);

      return {
        ...country,
        markets: filteredMarkets
      };
    }).filter(country => country.markets.length > 0);

    if (hasResults) {
      setExpandedCountries(newExpandedCountries);
      setExpandedMarkets(newExpandedMarkets);
    }

    setFilteredData(filtered);
  };

  const toggleCountryExpansion = (countryId) => {
    const newExpanded = new Set(expandedCountries);
    if (newExpanded.has(countryId)) {
      newExpanded.delete(countryId);
    } else {
      newExpanded.add(countryId);
    }
    setExpandedCountries(newExpanded);
  };

  const toggleMarketExpansion = (marketId) => {
    const newExpanded = new Set(expandedMarkets);
    if (newExpanded.has(marketId)) {
      newExpanded.delete(marketId);
    } else {
      newExpanded.add(marketId);
    }
    setExpandedMarkets(newExpanded);
  };

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
  };

  const handleBackToOverview = () => {
    setSelectedStock(null);
  };

  
const handleLogout = async () => {
  try {
    await dispatch(logoutUser()).unwrap();
    // Clear persisted state
    persistor.purge();
    // Navigate to login
    navigate('/login', { replace: true });
  } catch (error) {
    console.error('Logout error:', error);
    // Even if logout fails, clear local state and redirect
    persistor.purge();
    navigate('/login', { replace: true });
  }
};

  const handleSettings = () => {
    window.location.href = '/dash/settings';
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${isSidebarCollapsed ? 'w-16' : 'w-80'} bg-white shadow-xl border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out relative`}>
        {/* Sidebar Toggle */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-6 w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200 z-10"
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="w-3 h-3 text-gray-600" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-gray-600" />
          )}
        </button>

        {!isSidebarCollapsed && (
          <>
            {/* Search Section */}
            <div className="p-6 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search stocks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                />
              </div>
            </div>

            {/* Markets Navigation */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-6 text-center text-gray-500">
                  <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                  Loading markets...
                </div>
              ) : filteredData.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No stocks found</p>
                </div>
              ) : (
                <div className="p-4 space-y-2">
                  {filteredData.map(country => (
                    <div key={country.id} className="border border-gray-200 rounded-xl overflow-hidden">
                      {/* Country Header */}
                      <button
                        onClick={() => toggleCountryExpansion(country.id)}
                        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-gray-50 hover:from-slate-100 hover:to-gray-100 transition-all duration-200"
                      >
                        <div className="flex items-center space-x-3">
                          <Globe className="w-5 h-5 text-slate-600" />
                          <span className="font-semibold text-gray-800">{country.name}</span>
                        </div>
                        {expandedCountries.has(country.id) ? (
                          <ChevronDown className="w-5 h-5 text-slate-600" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-600" />
                        )}
                      </button>

                      {/* Markets */}
                      {expandedCountries.has(country.id) && (
                        <div className="bg-white">
                          {country.markets.map(market => (
                            <div key={market.id} className="border-t border-gray-100">
                              {/* Market Header */}
                              <button
                                onClick={() => toggleMarketExpansion(market.id)}
                                className="w-full flex items-center justify-between p-4 pl-8 hover:bg-gray-50 transition-colors duration-200"
                              >
                                <div className="flex items-center space-x-3">
                                  <Building2 className="w-4 h-4 text-emerald-600" />
                                  <span className="font-medium text-gray-700">{market.name}</span>
                                </div>
                                {expandedMarkets.has(market.id) ? (
                                  <ChevronDown className="w-4 h-4 text-emerald-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-emerald-600" />
                                )}
                              </button>

                              {/* Stocks */}
                              {expandedMarkets.has(market.id) && (
                                <div className="bg-gray-25">
                                  {market.stocks.map(stock => (
                                    <button
                                      key={stock.id}
                                      onClick={() => handleStockClick(stock)}
                                      className={`w-full flex items-center p-3 pl-16 hover:bg-blue-50 transition-colors duration-200 group ${selectedStock?.id === stock.id ? 'bg-blue-50 border-r-2 border-blue-500' : ''}`}
                                    >
                                      <BarChart3 className="w-4 h-4 text-indigo-500 mr-3 group-hover:text-indigo-600" />
                                      <span className="text-gray-700 group-hover:text-gray-900 font-medium">
                                        {stock.name}
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Collapsed Sidebar Content */}
        {isSidebarCollapsed && (
          <div className="flex flex-col items-center py-6 space-y-4">
            <Search className="w-6 h-6 text-gray-400" />
            <div className="w-px h-8 bg-gray-200"></div>
            <TrendingUp className="w-6 h-6 text-gray-400" />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation - Dark Theme */}
        <header className="bg-gray-900 shadow-lg border-b border-gray-800 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-4">
              {isSidebarCollapsed && (
                <button
                  onClick={toggleSidebar}
                  className="p-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors duration-200"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                FinanceApp
              </h1>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-800 transition-colors duration-200 text-gray-300 hover:text-white"
              >
                <div className="text-left">
                  <p className="text-sm font-semibold">{userFullName || 'User'}</p>
                  <p className="text-xs text-gray-400">{userEmail}</p>
                </div>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  <button
                    onClick={handleSettings}
                    className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <Settings className="w-4 h-4 mr-3" />
                    Settings
                  </button>
                  <hr className="my-1 border-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gradient-to-br from-gray-50 to-slate-100">
          <div className="max-w-7xl mx-auto h-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-full p-8">
              {selectedStock ? (
                <StockDisplayComponent 
                  stockData={selectedStock} 
                  onBack={handleBackToOverview}
                />
              ) : (
                <div className="text-center text-gray-500 mt-20">
                  <div className="mb-8">
                    <TrendingUp className="w-20 h-20 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-2xl font-bold mb-2 text-gray-700">Welcome to Your Dashboard</h3>
                    <p className="text-gray-500 text-lg">Select a stock from the sidebar to view detailed analysis</p>
                  </div>
                  
                  {/* Quick Stats Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                      <h4 className="font-semibold text-gray-700 mb-2">Total Markets</h4>
                      <p className="text-3xl font-bold text-blue-600">
                        {marketData.reduce((acc, country) => acc + country.markets.length, 0)}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-xl border border-emerald-100">
                      <h4 className="font-semibold text-gray-700 mb-2">Available Stocks</h4>
                      <p className="text-3xl font-bold text-emerald-600">
                        {marketData.reduce((acc, country) => 
                          acc + country.markets.reduce((mAcc, market) => mAcc + market.stocks.length, 0), 0
                        )}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-100">
                      <h4 className="font-semibold text-gray-700 mb-2">Countries</h4>
                      <p className="text-3xl font-bold text-purple-600">{marketData.length}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Click outside to close user menu */}
      {isUserMenuOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsUserMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Dashboard;