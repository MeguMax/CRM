import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { Dashboard } from './pages/Dashboard';
import { Contacts } from './pages/Contacts';
import { Deals } from './pages/Deals';
import { Tasks } from './pages/Tasks';
import { Layout } from './components/Layout/Layout';

function App() {
    return (
        <Provider store={store}>
            <Router>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/contacts" element={<Contacts />} />
                        <Route path="/deals" element={<Deals />} />
                        <Route path="/tasks" element={<Tasks />} />
                    </Routes>
                </Layout>
            </Router>
        </Provider>
    );
}

export default App;