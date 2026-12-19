import { ApiDocumentParser } from '@utils/api/document.parser';
import referenceApiDocument from '../../../../.doc/authezat-api-doc.json';
import apiDocumentJson from './files/sample-api-doc.json';

describe('parseApiDocument', () => {
    it('should parse the API document correctly', () => {
        const parser = new ApiDocumentParser();
        const parsed = parser.parseApiDocument(apiDocumentJson);

        expect(parsed).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    method: 'GET',
                    path: '/session/sessions',
                    operationId: 'findBySessionKey',
                }),
            ]),
        );
    });

    it('preserves endpoint paths and ignores non-operation path properties', () => {
        const parser = new ApiDocumentParser();
        const parsed = parser.parseApiDocument({
            paths: {
                '/users/{userId}': {
                    parameters: [{ name: 'userId', in: 'path' }],
                    get: { operationId: 'getUser' },
                    options: { operationId: 'optionsUser' },
                },
            },
        });

        expect(parsed).toHaveLength(1);
        expect(parsed[0]).toMatchObject({
            method: 'GET',
            path: '/users/{userId}',
            operationId: 'getUser',
            tags: [],
        });
    });

    it('parses array request bodies and parameters from the provided OpenAPI document', () => {
        const parsed = new ApiDocumentParser().parseApiDocument(referenceApiDocument);
        const bulkSave = parsed.find(
            (api) => api.method === 'POST' && api.path === '/server/servers/{serverSrl}/endpoints/bulk',
        );

        expect(bulkSave).toMatchObject({
            variables: [{ name: 'serverSrl', type: 'integer', required: true }],
            parameters: [{ name: 'createdBy', type: 'string', required: true }],
            requestBodies: [
                {
                    contentType: 'application/json',
                    schema: {
                        name: 'EndpointSavePayload',
                        type: 'array',
                    },
                },
            ],
        });
        expect(bulkSave?.requestBodies[0].schema?.propertyMap).toHaveProperty('method');
        expect(bulkSave?.requestBodies[0].schema?.propertyMap).toHaveProperty('detail');
    });
});
