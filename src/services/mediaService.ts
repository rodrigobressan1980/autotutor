import axios from 'axios';

export const searchImages = async (query: string) => {
  const apiKey = process.env.EXPO_PUBLIC_GOOGLE_CUSTOM_SEARCH_API_KEY;
  const cx = process.env.EXPO_PUBLIC_GOOGLE_SEARCH_ENGINE_ID;
  const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${cx}&q=${encodeURIComponent(query)}&searchType=image&num=1`;

  try {
    const response = await axios.get(url);
    return response.data.items?.[0]?.link || null;
  } catch (error) {
    console.error("Erro ao buscar imagem:", error);
    return null;
  }
};

export const searchYouTubeVideo = async (query: string) => {
  const apiKey = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(query + " tutorial como fazer")}&type=video&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    const videoId = response.data.items?.[0]?.id?.videoId;
    return videoId ? `https://www.youtube.com/watch?v=${videoId}` : null;
  } catch (error) {
    console.error("Erro ao buscar vídeo:", error);
    return null;
  }
};
