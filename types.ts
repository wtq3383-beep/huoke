
export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  text: string;
  sources: GroundingSource[];
  timestamp: number;
}

export interface LeadHistory {
  id: string;
  keyword: string;
  results: SearchResult;
}
