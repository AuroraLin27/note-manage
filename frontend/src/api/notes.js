import request from "@/utils/request";

export const articleCategoryService = () => {
  return request.get("/category");
};

export const articleCategoryAddService = (categoryData) => {
  return request.post("/category", categoryData);
};

export const articleCategoryUpdateService = (categoryData) => {
  return request.put("/category", categoryData);
};

export const articleCategoryDeleteService = (categoryId) => {
  return request.delete("/category?id=" + categoryId);
};

export const articleListService = (params) => {
  return request.get("/article", { params });
};

export const articleAddService = (articleData) => {
  return request.post("/article", articleData);
};

export const articleUpdateService = (articleData) => {
  return request.put("/article", articleData);
};
