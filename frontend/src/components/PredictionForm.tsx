import React, { useState } from 'react';
import type { PredictionRequest } from '../types/prediction';

interface Props {
  onSubmit: (data: PredictionRequest) => void;
  loading: boolean;
}

const PredictionForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState<PredictionRequest>({
    location: 'Other',
    carpet_area_sqft: 1000,
    floor_num: 2,
    bathroom: 2,
    balcony: 1,
    furnishing: 'Semi-Furnished',
    transaction: 'Resale',
    ownership: 'Freehold',
    facing: 'East',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: e.target.type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '450px', margin: '20px auto', textAlign: 'right', direction: 'rtl' }}>
      <h2>توقع سعر العقار</h2>
      
      <label>
        المساحة (قدم مربع):
        <input type="number" name="carpet_area_sqft" value={formData.carpet_area_sqft} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
      </label>

      <label>
        الدور:
        <input type="number" name="floor_num" value={formData.floor_num} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
      </label>

      <label>
        عدد الحمامات:
        <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
      </label>

      <label>
        عدد البلكونات:
        <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
      </label>

      <label>
        الفرش:
        <select name="furnishing" value={formData.furnishing} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option value="Semi-Furnished">Semi-Furnished</option>
          <option value="Unfurnished">Unfurnished</option>
          <option value="Furnished">Furnished</option>
        </select>
      </label>

      <label>
        نوع المعاملة:
        <select name="transaction" value={formData.transaction} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option value="Resale">Resale</option>
          <option value="New Property">New Property</option>
        </select>
      </label>

      <label>
        الملكية:
        <select name="ownership" value={formData.ownership} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option value="Freehold">Freehold</option>
          <option value="Leasehold">Leasehold</option>
        </select>
      </label>

      <label>
        الواجهة:
        <select name="facing" value={formData.facing} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
          <option value="East">East</option>
          <option value="West">West</option>
          <option value="North">North</option>
          <option value="South">South</option>
        </select>
      </label>

      <button type="submit" disabled={loading} style={{ padding: '12px', marginTop: '10px', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {loading ? 'جاري الحساب...' : 'حساب السعر المتوقع'}
      </button>
    </form>
  );
};

export default PredictionForm;