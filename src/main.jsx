import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'flatpickr/dist/flatpickr.min.css';
import '../assets/css/main.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.jsx';
import { store } from "../slice/store.js";
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
   <Provider store={store}>
      <StrictMode>
        <App />
      </StrictMode>
    </Provider>
);
