import React, { useState, useEffect, useCallback } from 'react';
import config from '../constants';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [varieties, setVarieties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newVariety, setNewVariety] = useState({
    name: '',
    description: '',
    color: 'Red',
    origin: '',
    tastingNotes: '',
    photo: null,
  });

  const loadVarieties = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('GrapeVariety').find({ 
        sort: { createdAt: 'desc' }, 
        include: ['owner'] 
      });
      setVarieties(response.data);
    } catch (error) {
      console.error('Failed to load grape varieties:', error);
    } finally {
      setIsLoading(false);
    }
  }, [manifest]);

  useEffect(() => {
    loadVarieties();
  }, [loadVarieties]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewVariety(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setNewVariety(prev => ({ ...prev, photo: e.target.files[0] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await manifest.from('GrapeVariety').create(newVariety);
      setNewVariety({ name: '', description: '', color: 'Red', origin: '', tastingNotes: '', photo: null });
      e.target.reset(); // Reset form fields including file input
      loadVarieties(); // Refresh the list
    } catch (error) {
      console.error('Failed to create variety:', error);
      alert('Could not create grape variety. Please check the form and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">VinoLog Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.name}!</p>
          </div>
          <div>
            <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-3"
            >
              Admin
            </a>
            <button
              onClick={onLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Grape Variety</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Grape Name (e.g., Cabernet Sauvignon)" value={newVariety.name} onChange={handleInputChange} className="w-full p-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
                <textarea name="description" placeholder="Description" value={newVariety.description} onChange={handleInputChange} className="w-full p-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500" rows="3"></textarea>
                <select name="color" value={newVariety.color} onChange={handleInputChange} className="w-full p-2 border rounded-md bg-white focus:ring-indigo-500 focus:border-indigo-500">
                  <option>Red</option>
                  <option>White</option>
                  <option>Rosé</option>
                </select>
                <input type="text" name="origin" placeholder="Region of Origin (e.g., Bordeaux, France)" value={newVariety.origin} onChange={handleInputChange} className="w-full p-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                <textarea name="tastingNotes" placeholder="Tasting Notes (e.g., black cherry, tobacco)" value={newVariety.tastingNotes} onChange={handleInputChange} className="w-full p-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500" rows="2"></textarea>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
                    <input type="file" name="photo" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-150 ease-in-out">Add Variety</button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Grape Collection</h2>
              {isLoading ? (
                <p className="text-gray-500">Loading varieties...</p>
              ) : varieties.length === 0 ? (
                <p className="text-gray-500">No grape varieties added yet. Add one using the form!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {varieties.map(v => (
                    <div key={v.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
                      {v.photo && <img src={v.photo.thumbnail.url} alt={v.name} className="w-full h-48 object-cover" />}
                      <div className="p-4">
                        <h3 className="font-bold text-lg text-gray-900">{v.name}</h3>
                        <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${v.color === 'Red' ? 'bg-red-100 text-red-800' : v.color === 'White' ? 'bg-yellow-100 text-yellow-800' : 'bg-pink-100 text-pink-800'}`}>{v.color}</span>
                        <p className="text-sm text-gray-600 mt-2">{v.description}</p>
                        <p className="text-xs text-gray-500 mt-2">Added by: {v.owner?.name || 'Unknown'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
