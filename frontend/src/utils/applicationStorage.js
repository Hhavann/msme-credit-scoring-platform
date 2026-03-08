export const saveApplicationId = (id) => {
  localStorage.setItem("applicationId", id);
};

export const getApplicationId = () => {
  return localStorage.getItem("applicationId");
};