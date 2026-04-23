import React, { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from LocalStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem("currentUser");
        const storedAuth = localStorage.getItem("isAuthenticated");

        if (storedUser && storedAuth === "true") {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    // Persist auth state to localStorage
    useEffect(() => {
        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            localStorage.setItem("isAuthenticated", "true");
        } else {
            localStorage.removeItem("currentUser");
            localStorage.removeItem("isAuthenticated");
        }
    }, [user, isAuthenticated]);

    // Register new user
    const register = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            toast.error("Email already registered!");
            return false;
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // Note: In production, hash the password!
            createdAt: new Date().toISOString()
        };

        // Save to users list
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        // Auto login after register
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        toast.success("Account created successfully!");
        return true;
    };

    // Login user
    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            setIsAuthenticated(true);
            toast.success(`Welcome back, ${foundUser.name}!`);
            return true;
        } else {
            toast.error("Invalid email or password!");
            return false;
        }
    };

    // Logout user
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem("currentUser");
        localStorage.removeItem("isAuthenticated");
        toast.success("Logged out successfully!");
    };

    const value = {
        user,
        isAuthenticated,
        isLoading,
        register,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;