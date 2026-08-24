import { useState } from 'react';
import PredictionForm from './components/PredictionForm';
import { getPricePrediction } from './api/predictionClient';
import type { PredictionRequest } from './types/prediction';

function App() {
  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (data: PredictionRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getPricePrediction(data);
      setPredictedPrice(result.predicted_price);
    } catch (err) {
      setError('حدث خطأ أثناء التواصل مع السيرفر');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
      <PredictionForm onSubmit={handlePredict} loading={loading} />
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {predictedPrice !== null && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #4CAF50', borderRadius: '8px' }}>
          <h3>السعر المتوقع:</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4CAF50' }}>
            {predictedPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })} روبية
          </p>
        </div>
      )}
    </div>
  );
}

export default App;