import type { Api } from './document.models';
import { ApiDocumentParser } from './document.parser';

export const parseApiDocument = (apiDocument: Record<string, unknown>): Api[] =>
    new ApiDocumentParser().parseApiDocument(apiDocument);
