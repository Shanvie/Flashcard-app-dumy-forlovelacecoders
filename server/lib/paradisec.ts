import type { FlashcardItem, CollectionMetadata } from '@shared/schema';

interface ParadisecItem {
  full_identifier: string;
  identifier: string;
  title: string;
  description?: string;
  collector?: string;
  language?: string;
  content_languages?: string[];
  subject_languages?: string[];
  region?: string;
  university?: string;
  collection?: {
    collection_id: string;
    title: string;
    collector_name?: string;
  };
  item_agents?: Array<{
    agent_name: string;
    agent_role: string;
  }>;
  essences?: Array<{
    filename: string;
    mimetype?: string;
    size?: number;
  }>;
}

interface ParadisecResponse {
  data: {
    items: {
      total: number;
      next_page?: number;
      results: ParadisecItem[];
    };
  };
}

interface CollectionResponse {
  data: {
    collection: {
      collection_id: string;
      title: string;
      description?: string;
      collector_name?: string;
      items_count?: number;
    };
  };
}

const PARADISEC_GRAPHQL_URL = 'https://catalog.paradisec.org.au/graphql';

export async function fetchGA3Items(page = 1, perPage = 100): Promise<ParadisecItem[]> {
  const query = `
    query GetGA3Items($page: Int, $perPage: Int) {
      items(
        collection_id: "GA3"
        page: $page
        per_page: $perPage
      ) {
        total
        next_page
        results {
          full_identifier
          identifier
          title
          description
          collector
          language
          content_languages
          subject_languages
          region
          university
          collection {
            collection_id
            title
            collector_name
          }
          item_agents {
            agent_name
            agent_role
          }
          essences {
            filename
            mimetype
            size
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(PARADISEC_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { page, perPage },
      }),
    });

    if (!response.ok) {
      throw new Error(`PARADISEC API error: ${response.status} ${response.statusText}`);
    }

    const data: ParadisecResponse = await response.json();
    
    if (!data.data?.items?.results) {
      return [];
    }

    return data.data.items.results;
  } catch (error) {
    console.error('Failed to fetch GA3 items:', error);
    throw error;
  }
}

export async function fetchGA3Collection(): Promise<CollectionMetadata | null> {
  const query = `
    query GetGA3Collection {
      collection(collection_id: "GA3") {
        collection_id
        title
        description
        collector_name
        items_count
      }
    }
  `;

  try {
    const response = await fetch(PARADISEC_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      return null;
    }

    const data: CollectionResponse = await response.json();
    
    if (!data.data?.collection) {
      return null;
    }

    const collection = data.data.collection;
    return {
      collectionId: collection.collection_id,
      title: collection.title,
      description: collection.description,
      collectorName: collection.collector_name,
      totalItems: collection.items_count || 0,
      lastFetched: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Failed to fetch GA3 collection:', error);
    return null;
  }
}

export function transformParadisecItemToFlashcard(item: ParadisecItem): FlashcardItem {
  const audioFiles = item.essences
    ?.filter(essence => {
      const mimetype = essence.mimetype?.toLowerCase() || '';
      return mimetype.includes('audio') || 
             essence.filename?.match(/\.(mp3|wav|ogg|m4a|flac)$/i);
    })
    .map(essence => ({
      url: `https://catalog.paradisec.org.au/repository/${item.full_identifier}/${essence.filename}`,
      filename: essence.filename,
      mimeType: essence.mimetype,
    }));

  const collector = item.collector || 
                    item.item_agents?.find(a => a.agent_role === 'collector')?.agent_name ||
                    item.collection?.collector_name;

  const frontText = item.title || item.identifier;
  
  let backText = item.description || 'No description available';
  if (backText.length > 300) {
    backText = backText.substring(0, 297) + '...';
  }

  const contentLanguages = item.content_languages || [];
  const subjectLanguages = item.subject_languages || [];
  
  const allLanguages = [...new Set([...contentLanguages, ...subjectLanguages])];
  const primaryLanguage = item.language || allLanguages[0];

  return {
    id: item.full_identifier,
    fullIdentifier: item.full_identifier,
    title: item.title,
    description: item.description,
    language: primaryLanguage,
    collector,
    contentLanguages,
    subjectLanguages,
    region: item.region,
    metadata: {
      university: item.university,
      collectionTitle: item.collection?.title,
    },
    audioFiles: audioFiles && audioFiles.length > 0 ? audioFiles : undefined,
    frontText,
    backText,
  };
}

const SAMPLE_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'GA3-001',
    fullIdentifier: 'GA3-001',
    title: 'Greetings and Introductions',
    description: 'Learn how to greet someone and introduce yourself in the local language.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Greetings and Introductions',
    backText: 'How do you say "Hello, my name is..." and introduce yourself to someone?',
  },
  {
    id: 'GA3-002',
    fullIdentifier: 'GA3-002',
    title: 'Counting Numbers 1-10',
    description: 'Basic counting in the indigenous language, numbers one through ten.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Counting Numbers 1-10',
    backText: 'Practice counting from one to ten in Gamilaraay language.',
  },
  {
    id: 'GA3-003',
    fullIdentifier: 'GA3-003',
    title: 'Family Relationships',
    description: 'Words for family members and kinship terms.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Family Relationships',
    backText: 'Learn the words for mother, father, sister, brother, and other family members.',
  },
  {
    id: 'GA3-004',
    fullIdentifier: 'GA3-004',
    title: 'Colors and Nature',
    description: 'Vocabulary for colors and natural elements like sky, water, and earth.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Colors and Nature',
    backText: 'What are the words for different colors and natural elements?',
  },
  {
    id: 'GA3-005',
    fullIdentifier: 'GA3-005',
    title: 'Animals and Wildlife',
    description: 'Names of common animals and wildlife in the region.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Animals and Wildlife',
    backText: 'Learn the names for kangaroo, emu, goanna, and other native animals.',
  },
  {
    id: 'GA3-006',
    fullIdentifier: 'GA3-006',
    title: 'Daily Activities',
    description: 'Verbs for common daily activities like eating, sleeping, and walking.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Daily Activities',
    backText: 'Practice verbs for everyday actions and activities.',
  },
  {
    id: 'GA3-007',
    fullIdentifier: 'GA3-007',
    title: 'Weather and Seasons',
    description: 'Vocabulary related to weather conditions and seasonal changes.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Weather and Seasons',
    backText: 'How do you talk about rain, sun, cold, heat, and different seasons?',
  },
  {
    id: 'GA3-008',
    fullIdentifier: 'GA3-008',
    title: 'Food and Meals',
    description: 'Words for traditional and modern foods, and meal-related vocabulary.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Food and Meals',
    backText: 'Learn vocabulary for different foods and eating occasions.',
  },
  {
    id: 'GA3-009',
    fullIdentifier: 'GA3-009',
    title: 'Directions and Locations',
    description: 'Spatial terms and directional vocabulary.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Directions and Locations',
    backText: 'Practice words for north, south, east, west, here, there, near, and far.',
  },
  {
    id: 'GA3-010',
    fullIdentifier: 'GA3-010',
    title: 'Traditional Stories',
    description: 'Introduction to storytelling and narrative structures.',
    language: 'Gamilaraay',
    collector: 'John Giacon',
    contentLanguages: ['Gamilaraay'],
    subjectLanguages: ['Gamilaraay', 'English'],
    region: 'New South Wales, Australia',
    metadata: {
      university: 'University of Sydney',
      collectionTitle: 'Gamilaraay Language Documentation',
    },
    frontText: 'Traditional Stories',
    backText: 'Learn phrases used in traditional storytelling and how stories begin.',
  },
];

export async function getAllFlashcards(): Promise<FlashcardItem[]> {
  try {
    const items = await fetchGA3Items(1, 100);
    if (items.length === 0) {
      console.log('No items from PARADISEC API, using sample data');
      return SAMPLE_FLASHCARDS;
    }
    return items.map(transformParadisecItemToFlashcard);
  } catch (error) {
    console.error('Failed to fetch from PARADISEC API, using sample data:', error);
    return SAMPLE_FLASHCARDS;
  }
}

export async function getFlashcardById(id: string): Promise<FlashcardItem | null> {
  try {
    const items = await fetchGA3Items(1, 100);
    const item = items.find(i => i.full_identifier === id);
    return item ? transformParadisecItemToFlashcard(item) : null;
  } catch (error) {
    console.error(`Failed to get flashcard ${id}:`, error);
    return null;
  }
}
