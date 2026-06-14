import { ApiDocumentParser } from '@utils/api/document.parser';
import apiDocumentJson from './files/sample-api-doc.json';

describe('parseApiDocument', () => {
    it('should parse the API document correctly', () => {
        const parser = new ApiDocumentParser();
        const parseResult = parser.parseApiDocument(apiDocumentJson);
        // console.log(parseResult);
    });
});
