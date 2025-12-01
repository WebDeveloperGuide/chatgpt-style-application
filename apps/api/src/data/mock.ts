import type { Message, TableData } from '@chat-app/shared';
import { generateId } from '../utils/id.js';

const tableDatasets: TableData[] = [
  {
    headers: ['Product', 'Category', 'Price', 'Stock', 'Rating'],
    rows: [
      { Product: 'MacBook Pro', Category: 'Laptop', Price: 2499, Stock: 45, Rating: 4.8 },
      { Product: 'iPhone 15', Category: 'Phone', Price: 999, Stock: 120, Rating: 4.6 },
      { Product: 'AirPods Pro', Category: 'Audio', Price: 249, Stock: 200, Rating: 4.7 },
      { Product: 'iPad Air', Category: 'Tablet', Price: 599, Stock: 80, Rating: 4.5 },
    ],
  },
  {
    headers: ['Country', 'Capital', 'Population', 'GDP (Trillion)', 'Continent'],
    rows: [
      { Country: 'USA', Capital: 'Washington D.C.', Population: '331M', 'GDP (Trillion)': 25.5, Continent: 'North America' },
      { Country: 'Japan', Capital: 'Tokyo', Population: '125M', 'GDP (Trillion)': 4.2, Continent: 'Asia' },
      { Country: 'Germany', Capital: 'Berlin', Population: '84M', 'GDP (Trillion)': 4.1, Continent: 'Europe' },
      { Country: 'India', Capital: 'New Delhi', Population: '1.4B', 'GDP (Trillion)': 3.7, Continent: 'Asia' },
    ],
  },
  {
    headers: ['Framework', 'Language', 'Stars', 'License', 'Year'],
    rows: [
      { Framework: 'React', Language: 'JavaScript', Stars: '220K', License: 'MIT', Year: 2013 },
      { Framework: 'Vue', Language: 'JavaScript', Stars: '207K', License: 'MIT', Year: 2014 },
      { Framework: 'Angular', Language: 'TypeScript', Stars: '95K', License: 'MIT', Year: 2016 },
      { Framework: 'Svelte', Language: 'JavaScript', Stars: '78K', License: 'MIT', Year: 2016 },
    ],
  },
];

const descriptions = [
  'Here is the data you requested, organized in a structured table format. The information is based on the latest available statistics.',
  'I found the relevant information for your query. The table below summarizes the key data points.',
  'Based on your question, I have compiled the following data. Feel free to ask for more details on any specific item.',
];

export const mockData = {
  generateResponse(): Message {
    const tableIndex = Math.floor(Math.random() * tableDatasets.length);
    const descIndex = Math.floor(Math.random() * descriptions.length);

    return {
      id: generateId(),
      role: 'assistant',
      content: descriptions[descIndex],
      tableData: tableDatasets[tableIndex],
      feedback: null,
      createdAt: new Date().toISOString(),
    };
  },
};
