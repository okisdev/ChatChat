import { GoogleSearchResult, GoogleSearchResultItem } from '@/types/search';

const DEFAULT_GOOGLE_SEARCH_BASE_URL = 'https://www.googleapis.com/customsearch/v1';

export const withGoogleSearch = async (
    query: string,
    searchAPIKey?: string,
    searchEngineID?: string,
    lang: string = 'en',
    searchBaseUrl?: string
) => {
    const apiKey = process.env.GOOGLE_SEARCH_API_KEY ?? searchAPIKey ?? '';

    const engineId = process.env.GOOGLE_SEARCH_ENGINE_ID ?? searchEngineID ?? '';

    const baseUrl = (
        searchBaseUrl ??
        process.env.GOOGLE_SEARCH_BASE_URL ??
        process.env.GOOGLE_CSE_BASE_URL ??
        DEFAULT_GOOGLE_SEARCH_BASE_URL
    ).trim().replace(/\/+$/, '') || DEFAULT_GOOGLE_SEARCH_BASE_URL;

    const searchUrl = `${baseUrl}?key=${encodeURIComponent(apiKey)}&cx=${encodeURIComponent(engineId)}&q=${encodeURIComponent(query)}&lr=lang_${encodeURIComponent(lang)}`;

    const response = await fetch(searchUrl, {
        method: 'GET',
    });

    if (!response.ok) {
        throw new Error(`Error(${response.status}): ${response.statusText}`);
    }

    return await response.json();
};

export const getGoogleSearchResultImage = (result: GoogleSearchResult) => {
    return result.items.map((item: GoogleSearchResultItem) => item.pagemap.cse_image?.[0].src);
};
