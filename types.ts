
export enum AnalysisVerdict {
  CREATED_BY_AI = 'CREATED_BY_AI',
  EDITED_BY_AI = 'EDITED_BY_AI',
  NO_WATERMARK = 'NO_WATERMARK',
  UNCERTAIN = 'UNCERTAIN'
}

export interface VideoSegment {
  startTime: string;
  endTime: string;
  type: 'visual' | 'audio' | 'both';
  description: string;
}

export interface AnalysisResult {
  verdict: AnalysisVerdict;
  summary: string;
  details: string;
  mediaDescription: string;
  segments?: VideoSegment[];
  confidenceScore: number;
}

export interface FileData {
  file: File;
  previewUrl: string;
  mimeType: string;
  base64: string;
}
