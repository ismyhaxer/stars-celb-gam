import { useState, useEffect } from 'react';

interface WikipediaImageResponse {
  query?: {
    pages?: {
      [key: string]: {
        thumbnail?: {
          source: string;
        };
        missing?: boolean;
      };
    };
  };
}

interface WikipediaSearchResponse {
  query?: {
    search?: Array<{
      title: string;
      snippet: string;
    }>;
  };
}

export const useWikipediaImage = (celebrityName: string, wikipediaSlug?: string) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!celebrityName) return;

    const fetchImage = async () => {
      setIsLoading(true);
      setError(null);
      setImageUrl(null);

      try {
        let imageFound = false;
        
        // Strategy 1: Try provided Wikipedia slug first (for cases like Xavi_(footballer,_born_1980))
        if (wikipediaSlug) {
          imageFound = await tryDirectSearch(wikipediaSlug);
        }
        
        // Strategy 2: Try direct name match
        if (!imageFound) {
          imageFound = await tryDirectSearch(celebrityName);
        }
        
        // Strategy 3: Try search API to find the correct page
        if (!imageFound) {
          imageFound = await trySearchBasedApproach(celebrityName);
        }
        
        // Strategy 4: Try common disambiguation patterns
        if (!imageFound) {
          imageFound = await tryDisambiguationPatterns(celebrityName);
        }
        
        if (!imageFound) {
          console.log(`No image found for ${celebrityName}`);
        }
        
      } catch (err) {
        console.error('Error fetching Wikipedia image:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    // Helper function: Try direct search
    const tryDirectSearch = async (name: string): Promise<boolean> => {
      const cleanName = name.replace(/\s+/g, '_');
      const response = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(cleanName)}&prop=pageimages&format=json&pithumbsize=500&origin=*`
      );

      if (!response.ok) return false;

      const data: WikipediaImageResponse = await response.json();
      if (data.query?.pages) {
        const pages = Object.values(data.query.pages);
        const page = pages[0];
        
        if (page?.thumbnail?.source && !page.missing) {
          setImageUrl(page.thumbnail.source);
          return true;
        }
      }
      return false;
    };

    // Helper function: Use search API to find correct page
    const trySearchBasedApproach = async (name: string): Promise<boolean> => {
      try {
        const searchResponse = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name)}&format=json&srlimit=5&origin=*`
        );

        if (!searchResponse.ok) return false;

        const searchData: WikipediaSearchResponse = await searchResponse.json();
        const searchResults = searchData.query?.search || [];

        // Try each search result until we find one with an image
        for (const result of searchResults) {
          const imageResponse = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(result.title)}&prop=pageimages&format=json&pithumbsize=500&origin=*`
          );

          if (imageResponse.ok) {
            const imageData: WikipediaImageResponse = await imageResponse.json();
            if (imageData.query?.pages) {
              const pages = Object.values(imageData.query.pages);
              const page = pages[0];
              
              if (page?.thumbnail?.source && !page.missing) {
                setImageUrl(page.thumbnail.source);
                return true;
              }
            }
          }
        }
        return false;
      } catch (error) {
        console.error('Search-based approach failed:', error);
        return false;
      }
    };

    // Helper function: Try common disambiguation patterns
    const tryDisambiguationPatterns = async (name: string): Promise<boolean> => {
      const patterns = [
        `${name}_(footballer)`,
        `${name}_(soccer_player)`,
        `${name}_(actor)`,
        `${name}_(actress)`,
        `${name}_(singer)`,
        `${name}_(musician)`,
        `${name}_(basketball)`,
        `${name}_(basketball_player)`,
        `${name}_(wrestler)`,
        `${name}_(fighter)`,
        `${name}_(MMA)`,
        `${name}_(UFC)`,
        `${name}_(footballer,_born_1980)`,
        `${name}_(footballer,_born_1985)`,
        `${name}_(footballer,_born_1990)`,
        `${name}_(born_1980)`,
        `${name}_(born_1985)`,
        `${name}_(born_1990)`,
        `${name}_(born_1995)`
      ];

      for (const pattern of patterns) {
        try {
          const cleanPattern = pattern.replace(/\s+/g, '_');
          const response = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(cleanPattern)}&prop=pageimages&format=json&pithumbsize=500&origin=*`
          );

          if (response.ok) {
            const data: WikipediaImageResponse = await response.json();
            if (data.query?.pages) {
              const pages = Object.values(data.query.pages);
              const page = pages[0];
              
              if (page?.thumbnail?.source && !page.missing) {
                setImageUrl(page.thumbnail.source);
                return true;
              }
            }
          }
        } catch (error) {
          console.error(`Failed trying pattern ${pattern}:`, error);
          continue;
        }
      }
      return false;
    };

    fetchImage();
  }, [celebrityName, wikipediaSlug]);

  return { imageUrl, isLoading, error };
};