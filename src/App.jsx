import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Пожалуйста, введите имя пользователя!');
      return;
    }
    toast.success(`Пользователь "${name}" успешно создан!`);
    setName('');
  };

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>Создать пользователя</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Имя пользователя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', fontSize: '16px' }}>
          Создать
        </button>
      </form>

      {/* Компонент для показа уведомлений */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default App;
