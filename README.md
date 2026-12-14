# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Customizations

make new react app
```shell
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

setup bootstrap
```shell
npm install bootstrap
```

src/main.jsx
```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Optional: only needed for interactive JS components
import './index.css'; //custom css can override bootstrap
```

example using bootstrap - use bootstrap in any component
```javascript
//use className, not class
export default function App() {
  return (
    <div className="container mt-4">
      <button className="btn btn-primary">Click me</button>
    </div>
  );
}
```

setup react router -- a second page
```shell
npm install react-router
```

src/main.jsx
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

```javascript
import { Routes, Route, Link } from 'react-router';

function Home() {
  return <h1>Home Page</h1>;
}

function SecondPage() {
  return <h1>Second Page</h1>;
}

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/second">Second Page</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/second" element={<SecondPage />} />
      </Routes>
    </>
  );
}
```

force Vite to Clear its Dependency Cache & Restart
```shell
npm ls # list installed packages
# Stop your dev server
npx vite --force 
```

## Style

- LightBand: #F8FAFC (Ice Cloud)
- DarkBand: #EBF1F8 (Soft Periwinkle)
- Accent color for buttons/badges: #3B82F6 (Cornflower Blue)
- Vibe: Fresh and developer-friendly without feeling cold or sterile



