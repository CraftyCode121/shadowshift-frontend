import api from './axios';

export const mediaAPI = {
    uploadImage: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/media/upload/image', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    uploadVideo: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/media/upload/video', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    getMyMedia: async () => {
        const response = await api.get('/media/my-media');
        return response.data;
    },

    downloadMedia: async (mediaId) => {
        const response = await api.get(`/media/${mediaId}/download`, {
            responseType: 'blob',
        });
        return response.data;
    },

    
    downloadFromUrl: async (url) => {
        const response = await api.get(url, { responseType: 'blob' });
        return response.data;
    },
};