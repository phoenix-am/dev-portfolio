import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3030/api/v1';

const apiClient = axios.create({
    baseURL: apiBaseUrl,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const blogService = {
    getAll: (params = {}) => apiClient.get('/blogs/all', { params }),
    getById: (id) => apiClient.get(`/blogs/${id}`),
    getBySlug: (slug, params = {}) => apiClient.get(`/blogs/${slug}`, { params }),
    getFeatured: () => apiClient.get('/blogs/featured'),
    like: (id) => apiClient.put(`/blogs/like/${id}`),
    share: (id) => apiClient.put(`/blogs/share/${id}`),
};

export const projectService = {
    getAll: (params = {}) => apiClient.get('/projects/all', { params }),
    getById: (id) => apiClient.get(`/projects/${id}`),
};

export const portfolioService = {
    getPublic: () => apiClient.get('/portfolio/public'),
};

export const githubService = {
    getShowcase: () => apiClient.get('/github/showcase'),
};

export const commentService = {
    add: (data) => apiClient.post('/comments/add', data),
    getByBlog: (blogId) => apiClient.get(`/comments/blog/${blogId}`),
};

export const contactService = {
    create: (data) => apiClient.post('/contact_request/create', data),
};

export default apiClient;
