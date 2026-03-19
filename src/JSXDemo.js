import React from 'react';

function JSXDemo() {
  const elementJSX = <h1 className="h1">Bonjour JSX</h1>;

  return (
    <div>
      {elementJSX}
      <label htmlFor="input">Veuillez entrer votre nom :</label>
      <input id="input" />
    </div>
  );
}

export default JSXDemo;