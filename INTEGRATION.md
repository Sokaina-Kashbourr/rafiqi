# Frontend-Backend Integration Guide

This guide explains how to integrate the React frontend with the Laravel backend API.

## API Configuration

### Base URL

The frontend should use the API base URL from environment variables:

```javascript
// apps/frontend/src/config/api.js
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
```

### API Service Setup

Create an API service with Axios:

```javascript
// apps/frontend/src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Important for Sanctum cookies
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

## Authentication Flow

### Student Login

```javascript
// apps/frontend/src/services/auth.js
import api from './api';

export const studentLogin = async (email, password) => {
  try {
    const response = await api.post('/student/login', {
      username: email, // or email based on your API
      password: password,
    });
    
    const { token } = response.data;
    localStorage.setItem('token', token);
    
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const studentRegister = async (userData) => {
  try {
    const response = await api.post('/student/register', userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  // Call logout endpoint if needed
  api.post('/logout');
};
```

### Using Authentication in Components

```javascript
// apps/frontend/src/components/Login.jsx
import { useState } from 'react';
import { studentLogin } from '../services/auth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentLogin(email, password);
      // Redirect to dashboard
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

## API Endpoints Reference

### Student Endpoints

```javascript
// Get subjects (filtered by student's stream)
GET /api/student/subjects

// Get subject with chapters
GET /api/student/subjects/{id}

// Get chapter with questions
GET /api/student/chapters/{id}

// Create quiz
POST /api/student/quizzes
Body: {
  chapter_ids: [1, 2, 3],
  number_of_questions: 20,
  level: 'medium' // or 'hard'
}

// Submit quiz
POST /api/student/quizzes/{id}/submit
Body: {
  answers: {
    question_id: 'selected_answer'
  }
}

// Get results
GET /api/student/results/{id}

// Get centers
GET /api/student/centers

// Get courses
GET /api/student/courses
```

### Example API Service

```javascript
// apps/frontend/src/services/subjects.js
import api from './api';

export const getSubjects = async () => {
  const response = await api.get('/student/subjects');
  return response.data;
};

export const getSubject = async (id) => {
  const response = await api.get(`/student/subjects/${id}`);
  return response.data;
};

export const getChapter = async (id) => {
  const response = await api.get(`/student/chapters/${id}`);
  return response.data;
};
```

## CORS Configuration

The backend is already configured to accept requests from:
- `http://localhost:3000` (Create React App)
- `http://localhost:5173` (Vite)

If using a different port, update:
1. `apps/backend/config/sanctum.php` - Add your frontend URL
2. `apps/backend/.env` - Update `SANCTUM_STATEFUL_DOMAINS`

## Error Handling

```javascript
// apps/frontend/src/utils/errorHandler.js
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error
    const { status, data } = error.response;
    
    switch (status) {
      case 401:
        return 'Unauthorized. Please login again.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'Resource not found.';
      case 422:
        return data.message || 'Validation error.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return data.message || 'An error occurred.';
    }
  } else if (error.request) {
    // Request made but no response
    return 'Network error. Please check your connection.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred.';
  }
};
```

## State Management

### Using React Context

```javascript
// apps/frontend/src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (token) {
      // Fetch user data
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await api.get('/student/profile');
      setUser(response.data);
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

## Testing the Integration

1. **Start Backend:**
   ```bash
   npm run dev:backend
   ```

2. **Start Frontend:**
   ```bash
   npm run dev:frontend
   ```

3. **Test API Connection:**
   ```javascript
   // In browser console or component
   fetch('http://localhost:8000/api/student/subjects', {
     headers: {
       'Authorization': `Bearer ${localStorage.getItem('token')}`
     }
   })
   .then(res => res.json())
   .then(console.log);
   ```

## Common Issues

### CORS Errors

**Problem:** Browser blocks requests due to CORS policy.

**Solution:**
1. Verify frontend URL is in `SANCTUM_STATEFUL_DOMAINS`
2. Check `apps/backend/config/sanctum.php`
3. Clear config cache: `php artisan config:clear`

### 401 Unauthorized

**Problem:** Token expired or invalid.

**Solution:**
1. Check token in localStorage
2. Verify token format: `Bearer {token}`
3. Check token expiration
4. Re-login if needed

### Network Errors

**Problem:** Can't connect to API.

**Solution:**
1. Verify backend is running: `http://localhost:8000`
2. Check `VITE_API_URL` in frontend `.env`
3. Verify no firewall blocking requests

## Best Practices

1. **Always use environment variables** for API URLs
2. **Handle errors gracefully** with user-friendly messages
3. **Store tokens securely** (consider httpOnly cookies for production)
4. **Implement token refresh** if using JWT
5. **Validate data** on both frontend and backend
6. **Use TypeScript** for type safety (recommended)
7. **Implement loading states** for better UX
8. **Cache API responses** when appropriate

## Next Steps

1. Set up React Router for navigation
2. Create protected routes with authentication
3. Implement form validation
4. Add error boundaries
5. Set up state management (Redux/Zustand)
6. Add loading indicators
7. Implement pagination for lists
8. Add search and filtering

