import React from 'react';

interface Props {
  price: number | null;
  onReset: () => void;
}

const ResultPage: React.FC<Props> = ({ price, onReset }) => {
  if (price === null) return null;

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>نتيجة توقع السعر</h2>
      <div style={{ margin: '20px auto', padding: '20px', border: '2px solid #4CAF50', borderRadius: '10px', maxWidth: '400px' }}>
        <p style={{ fontSize: '18px' }}>السعر التقديري للعقار هو:</p>
        <h1 style={{ color: '#4CAF50', fontSize: '32px' }}>
          {price.toLocaleString(undefined, { maximumFractionDigits: 2 })} روبية
        </h1>
      </div>
      <button onClick={onReset} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        حساب سعر عقار آخر
      </button>
    </div>
  );
};

export default ResultPage;