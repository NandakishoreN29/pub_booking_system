export const loginStore = (token, role) => {
  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
};
export const logoutStore = () => {
  localStorage.removeItem('token'); localStorage.removeItem('role');
};
export const isLoggedIn = () => !!localStorage.getItem('token');
export const getRole = () => localStorage.getItem('role') || 'user';
