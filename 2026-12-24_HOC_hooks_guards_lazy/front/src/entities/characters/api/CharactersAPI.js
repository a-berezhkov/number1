import axiosInstance from "../../../shared/lib/axiosInstance";

class CharactersAPI {
  static async getCharacters() {
    const { data } = await axiosInstance.get(`/characters`);
    return data;
  }

  static async getCharacter(id) {
    const { data } = await axiosInstance.get(`/characters/${id}`);
    return data;
  }

  static async createCharacters(character) {
    const { data } = await axiosInstance.post(`/characters`, character);
    return data;
  }

  static async updateCharacters(id, character) {
    const { data } = await axiosInstance.put(`/characters/${id}`, character);
    return data;
  }

  static async deleteCharacters(id) {
    const { data } = await axiosInstance.delete(`/characters/${id}`);
    return data;
  }
}

export default CharactersAPI;
