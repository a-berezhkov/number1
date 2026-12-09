import { getAccessToken } from "../../lib/userStorage";

class CategoriesAPI {
  /**
   * Get all categories
   * @returns []
   */
  static async getCategories() {
    try {
      const res = await fetch(import.meta.env.VITE_BASE_URL + "categories");
      return {
        success: true,
        data: await res.json(),
        message: "",
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        message: error.message,
      };
    }
  }
  /**
   * Get one Category
   * @param {number} id
   * @returns  {}
   */
  static async getCategory(id) {
    const res = await fetch(import.meta.env.VITE_BASE_URL + `categories/${id}`);
    return await res.json();
  }

  static async createCategory(name, description) {
    // Нет обработки ошибок
    const res = fetch(import.meta.env.VITE_BASE_URL + "categories", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${getAccessToken()} `,
      },
      body: JSON.stringify({ name, description }),
    });
    return (await res).json();
  }

  static async deleteCategory(id) {
    const res = await fetch(
      import.meta.env.VITE_BASE_URL + `categories/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getAccessToken()} `,
        },
      },
    );
    return res.status === 200;
  }
}

export default CategoriesAPI;
