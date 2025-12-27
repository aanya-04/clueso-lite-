// const API_BASE_URL = 'http://localhost:8000';

// export const api = {
//   async signup(email, password, name) {
//     const res = await fetch(`${API_BASE_URL}/auth/signup`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email, password, name })
//     });
    
//     if (!res.ok) {
//       const error = await res.json();
//       throw new Error(error.error || 'Signup failed');
//     }
    
//     return res.json();
//   },
  
//   async login(email, password) {
//     const res = await fetch(`${API_BASE_URL}/auth/login`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email, password })
//     });
    
//     if (!res.ok) {
//       const error = await res.json();
//       throw new Error(error.error || 'Login failed');
//     }
    
//     return res.json();
//   },
  
//   async getProjects(token) {
//     const res = await fetch(`${API_BASE_URL}/projects`, {
//       headers: { 'Authorization': `Bearer ${token}` }
//     });
    
//     if (!res.ok) throw new Error('Failed to fetch projects');
//     return res.json();
//   },
  
//   async createProject(token, name, description) {
//     const res = await fetch(`${API_BASE_URL}/projects`, {
//       method: 'POST',
//       headers: { 
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({ name, description })
//     });
    
//     if (!res.ok) throw new Error('Failed to create project');
//     return res.json();
//   },
  
//   async getProject(token, id) {
//     const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
//       headers: { 'Authorization': `Bearer ${token}` }
//     });
    
//     if (!res.ok) throw new Error('Failed to fetch project');
//     return res.json();
//   },
  
//   async uploadVideo(token, projectId, file) {
//     const formData = new FormData();
//     formData.append('video', file);
    
//     const res = await fetch(`${API_BASE_URL}/projects/${projectId}/upload`, {
//       method: 'POST',
//       headers: { 'Authorization': `Bearer ${token}` },
//       body: formData
//     });
    
//     if (!res.ok) throw new Error('Failed to upload video');
//     return res.json();
//   }
// };


const API_BASE_URL = 'http://localhost:8000';

export const api = {
  async signup(email, password, name) {
    console.log('🔵 Signup API call to:', `${API_BASE_URL}/auth/signup`);
    console.log('🔵 Data:', { name, email });
    
    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    });
    
    console.log('🔵 Response status:', res.status);
    
    if (!res.ok) {
      const error = await res.json();
      console.error('🔴 API Error:', error);
      throw new Error(error.error || 'Signup failed');
    }
    
    const data = await res.json();
    console.log('🟢 Success:', data);
    return data;
  },
  
  async login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Login failed');
    }
    
    return res.json();
  },
  
  async getProjects(token) {
    const res = await fetch(`${API_BASE_URL}/projects`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to fetch projects');
    }
    
    return res.json();
  },
  
  async createProject(token, name, description) {
    const res = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, description })
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to create project');
    }
    
    return res.json();
  },
  
  async getProject(token, id) {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to fetch project');
    }
    
    return res.json();
  },
  
  async uploadVideo(token, projectId, file) {
    const formData = new FormData();
    formData.append('video', file);
    
    const res = await fetch(`${API_BASE_URL}/projects/${projectId}/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to upload video');
    }
    
    return res.json();
  }
};