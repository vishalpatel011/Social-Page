export const API_BASE_URL = 'http://localhost:4000/api';

export const mockFileUpload = (file) => {
    return new Promise((resolve, reject) => {
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        const maxSize = 5 * 1024 * 1024;
        
        if (!validTypes.includes(file.type)) {
            reject(new Error('Invalid file type. Please upload an image.'));
            return;
        }
        
        if (file.size > maxSize) {
            reject(new Error('File too large. Maximum size is 5MB.'));
            return;
        }
        
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
    });
};