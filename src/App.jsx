import React, {useEffect} from 'react';
import '@/App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HashRouter } from 'react-router-dom';

import ProtectedRoute from '@/Components/ProtectedRoute';
import UseAuthStore from '@/Stores/UseAuthStore';
import UseThemeStore from "@/Stores/UseThemeStore";

import LandingPage from '@/Pages/LandingPage';
import Dashboard from '@/Pages/Dashboard'; 
import NotFoundPage from '@/Pages/NotFoundPage';
import Login from '@/features/Login'

function App() {
    const isAuthenticated = UseAuthStore((state) => state.isAuthenticated);
    const initTheme = UseThemeStore((state) => state.initTheme);

    useEffect(() => { initTheme(); }, [initTheme]);

    return (
        <Router>
            <Routes>
                <Route path='/' element={ <LandingPage /> } />
                <Route path='/login' element={ <Login /> } />

                <Route 
                    path='/dashboard' 
                    element={
                        <ProtectedRoute isAllowed={isAuthenticated}>
                            <Dashboard />
                        </ProtectedRoute>
                    } 
                >
                </Route>
                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        </Router>
    );
}

export default App;