# 🏡 House Price Prediction App

تطبيق متكامل لتوقع أسعار العقارات باستخدام تقنيات تعلم الآلة (Machine Learning). يتكون المشروع من خلفية برمجية (Backend) مبنية باستخدام **FastAPI** وواجهة مستخدم (Frontend) تفاعلية مبنية باستخدام **React** و **TypeScript** مع **Vite**.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

* **Backend:** Python, FastAPI, Scikit-Learn, Pandas, NumPy, Uvicorn
* **Frontend:** React, TypeScript, Vite
* **Model Training:** Scikit-Learn Pipeline & Machine Learning Algorithms

---

## 📁 هيكل المشروع (Project Structure)

```text
Final_project/
├── backend/                # السيرفر الخاص بالـ FastAPI والنموذج
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   │       └── prediction.py   # المسار الخاص باستقبال البيانات وإرجاع التوقع
│   │   └── main.py                 # الملف الرئيسي لتشغيل FastAPI وتحميل النموذج
│   └── models/
│       └── house_price.pkl         # ملف النموذج المدرب (Scikit-Learn Model)
├── frontend/               # واجهة المستخدم React + Vite
│   ├── src/
│   │   ├── components/
│   │   │   └── PredictionForm.tsx  # نموذج إدخال مواصفات العقار
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── ResultPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   └── types/
│   │       └── prediction.ts       # تعريف أنواع البيانات (TypeScript Types)
│   └── package.json
├── requirements.txt        # المكتبات المطلوبة للـ Python
└── README.md
