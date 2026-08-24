import React from 'react';

const NotFoundPage: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>404 - الصفحة غير موجودة</h1>
      <p>الرابط الذي تحاول الوصول إليه غير صحيح.</p>
    </div>
  );
};

export default NotFoundPage;