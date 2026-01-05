import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/site.css';
import serviceCategories from '../serviceCategories.json';

const ProviderRegistration = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  // Multiple categories with sub-services per category
  const [formData, setFormData] = useState({
    services: [], // [{ category: 'key', subServices: ['svc1', 'svc2'] }]
    experience: '',
    hourlyRate: '',
    description: '',
    certifications: [''],
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  });

  // Category to add from dropdown and expanded accordion category
  const [categoryToAdd, setCategoryToAdd] = useState('');
  const [expandedCategory, setExpandedCategory] = useState('');
  const [customInputs, setCustomInputs] = useState({}); // { [categoryKey]: 'custom text' }

  const categories = Object.keys(serviceCategories || {});

  const humanize = (key) => serviceCategories[key]?.title || key.charAt(0).toUpperCase() + key.slice(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payloadServices = formData.services.map((s) => ({
        category: s.category,
        subServices: s.subServices,
        experience: formData.experience,
        hourlyRate: formData.hourlyRate,
        description: formData.description,
        certifications: formData.certifications,
        address: formData.address
      }));

      const response = await axios.post('/api/services/register-provider', {
        userId: user._id,
        services: payloadServices
      });

      updateUser(response.data.user);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error registering as provider:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const isCategorySelected = (categoryKey) =>
    formData.services.some((s) => s.category === categoryKey);

  const addCategory = () => {
    const key = (categoryToAdd || '').trim();
    if (!key) return;
    if (isCategorySelected(key)) {
      setCategoryToAdd('');
      setExpandedCategory(key);
      return;
    }
    setFormData((prev) => ({
      ...prev,
      services: [...prev.services, { category: key, subServices: [] }]
    }));
    setCategoryToAdd('');
    setExpandedCategory(key);
  };

  const removeCategory = (categoryKey) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.category !== categoryKey)
    }));
    setCustomInputs((prev) => {
      const next = { ...prev };
      delete next[categoryKey];
      return next;
    });
    if (expandedCategory === categoryKey) setExpandedCategory('');
  };

  const toggleServiceSelection = (categoryKey, serviceName) => {
    setFormData((prev) => {
      const idx = prev.services.findIndex((s) => s.category === categoryKey);
      if (idx === -1) return prev;
      const entry = prev.services[idx];
      const exists = entry.subServices.includes(serviceName);
      const updated = {
        ...entry,
        subServices: exists
          ? entry.subServices.filter((s) => s !== serviceName)
          : [...entry.subServices, serviceName]
      };
      const next = prev.services.slice();
      next[idx] = updated;
      return { ...prev, services: next };
    });
  };

  const setCustomInputFor = (categoryKey, value) => {
    setCustomInputs((prev) => ({ ...prev, [categoryKey]: value }));
  };

  const addCustomSubService = (categoryKey) => {
    const value = (customInputs[categoryKey] || '').trim();
    if (!value) return;
    setFormData((prev) => {
      const idx = prev.services.findIndex((s) => s.category === categoryKey);
      if (idx === -1) return prev;
      const entry = prev.services[idx];
      const updated = {
        ...entry,
        subServices: [...new Set([...entry.subServices, value])]
      };
      const next = prev.services.slice();
      next[idx] = updated;
      return { ...prev, services: next };
    });
    setCustomInputFor(categoryKey, '');
  };

  return (
    <div className="page">
      <div className="container container-narrow">
        <h1 className="page-title mb-4">Become a Service Provider</h1>

        <form onSubmit={handleSubmit} className="form-card">
          <div style={{ display: 'grid', gap: '1rem' }}>
            {/* Category selection (compact) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Categories *</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select
                  value={categoryToAdd}
                  onChange={(e) => setCategoryToAdd(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select category to add</option>
                  {categories.map((categoryKey) => (
                    <option key={categoryKey} value={categoryKey}>
                      {humanize(categoryKey)}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn-outline" onClick={addCategory}>
                  Add
                </button>
              </div>
              {/* Selected category chips */}
              {formData.services.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                  {formData.services.map((s) => (
                    <span key={s.category} className="chip">
                      <button
                        type="button"
                        className={`chip-label ${expandedCategory === s.category ? 'active' : ''}`}
                        onClick={() => setExpandedCategory(expandedCategory === s.category ? '' : s.category)}
                        title="Click to expand/collapse"
                      >
                        {humanize(s.category)}
                      </button>
                      <button
                        type="button"
                        className="chip-remove"
                        onClick={() => removeCategory(s.category)}
                        title="Remove category"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion for the currently expanded category */}
            {expandedCategory && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Services You Offer *</label>
                <div className="card card-muted" style={{ padding: '0.75rem 1rem' }}>
                  <div className="mb-2" style={{ fontWeight: 600 }}>{humanize(expandedCategory)}</div>
                  <div style={{ display: 'grid', gap: 8, marginBottom: 8 }}>
                    {(serviceCategories[expandedCategory]?.services || []).map((svc) => (
                      <label key={svc} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <input
                          type="checkbox"
                          checked={
                            formData.services.find((s) => s.category === expandedCategory)?.subServices.includes(svc) || false
                          }
                          onChange={() => toggleServiceSelection(expandedCategory, svc)}
                        />
                        <span style={{ textTransform: 'none' }}>{svc}</span>
                      </label>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                      type="text"
                      placeholder="Add custom service"
                      value={customInputs[expandedCategory] || ''}
                      onChange={(e) => setCustomInputFor(expandedCategory, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                    <button type="button" onClick={() => addCustomSubService(expandedCategory)} className="btn btn-outline">
                      Add
                    </button>
                  </div>
                  <p className="text-muted mt-2">
                    Selected: {formData.services.find((s) => s.category === expandedCategory)?.subServices.length || 0}
                  </p>
                </div>
              </div>
            )}

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience *</label>
              <input
                type="number"
                name="experience"
                required
                min="0"
                step="0.5"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            {/* Hourly Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hourly Rate ($) *</label>
              <input
                type="number"
                name="hourlyRate"
                required
                min="0"
                step="0.01"
                value={formData.hourlyRate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Description *</label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Describe your services, expertise, and what customers can expect..."
              />
            </div>

            {/* Address */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Street Address *</label>
                <input
                  type="text"
                  name="address.street"
                  required
                  value={formData.address.street}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  name="address.city"
                  required
                  value={formData.address.city}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                <input
                  type="text"
                  name="address.state"
                  required
                  value={formData.address.state}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code *</label>
                <input
                  type="text"
                  name="address.zipCode"
                  required
                  value={formData.address.zipCode}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button type="submit" className="btn btn-primary btn-block">Register as Service Provider</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProviderRegistration;
