import React from 'react';
import Aside from './components/Aside.jsx';
import Content from './components/Content.jsx';

const App = () => {
  return (
    <div className="min-h-screen">
      <Aside />
      {/* Main Body */}
      <Content />
    </div>
  );
};

export default App;

