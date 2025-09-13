// utils/types.ts
export interface Article {
  // 假设原有 Article 接口的字段
  id?: string;
  title: string;
  authors: string;
  source: string;
  pubyear: string;
  doi: string;
  claim: string;
  evidence: string;
}

export interface ArticlesInterface {
  id?: string;
  title: string;
  authors: string;
  source: string;
  pubyear: string;
  doi: string;
  linked_discussion: string; // 表单提交的 linked_discussion 字段
}