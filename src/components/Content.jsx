import React from 'react';
import Nav from './Nav.jsx';
import Videos from './Videos.jsx';

const Content = () => {
  return (
    <div className=" md:ml-55 min-h-screen">
      <Nav />
      <Videos />
    </div>
  );
};

export default Content;
