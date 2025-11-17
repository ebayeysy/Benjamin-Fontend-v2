import axios from 'axios';

export const checkAuth = async () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const { data } = await axios.get('http://localhost:3000/api/user/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (err) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return null;
  }
};
