import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.scss';
import './ui/components/Button/Button/Button.scss'; // before the components that override it
import App from './App.tsx';
import { Provider } from 'react-redux';
import store from './store';

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</StrictMode>,
);
