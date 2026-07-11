import API from './axios';

export const fetchAvailableTasks = () => API.get('/talent/tasks/available');
export const fetchMyTasks = (id) => {
    return API.get(`/talent/tasks/${id}`)
};
export const claimTask = (id) => API.put(`/talent/tasks/${id}/claim`);
