import {
    Api,
    ApiParameter,
    ApiRequestBody,
    ApiResponseBody,
    ApiSchema,
    ApiVariable,
    RequestMethod,
} from './document.models';

const isObject = (value: unknown): value is Record<string, unknown> => {
    return typeof value === 'object' && value !== null;
};

interface MethodParseResult {
    method: RequestMethod;
    spec: SpecParseResult;
}

interface SpecParseResult {
    tags: string[];
    operationId: string;
    summary?: string;
    description?: string;
    parameters: ApiParameter[];
    variables: ApiVariable[];
    requestBodies: ApiRequestBody[];
    responseBodies: ApiResponseBody[];
}

export class ApiDocumentParser {
    private schemaMap: Record<string, ApiSchema> = {};

    parseApiDocument(apiDocument: Record<string, unknown>): Api[] {
        this.schemaMap = {};
        const apis: Api[] = [];

        if (!('paths' in apiDocument) || !isObject(apiDocument.paths)) {
            return [];
        }

        if (
            'components' in apiDocument &&
            isObject(apiDocument.components) &&
            'schemas' in apiDocument.components &&
            isObject(apiDocument.components.schemas)
        ) {
            this.initSchemaMap(apiDocument.components.schemas);
        }

        Object.entries(apiDocument.paths).forEach(([path, methodMap]) => {
            if (!isObject(methodMap)) {
                return;
            }

            const methodParseResults = this.parseMethodMap(methodMap);
            const processedPath = '/' + path.replace(/^\/+/, '').replaceAll('{', ':').replaceAll('}', '');
            apis.push(
                ...methodParseResults.map((result) => ({
                    path: processedPath,
                    method: result.method,
                    tags: result.spec.tags,
                    summary: result.spec.summary,
                    description: result.spec.description,
                    operationId: result.spec.operationId,
                    parameters: result.spec.parameters,
                    variables: result.spec.variables,
                    requestBodies: result.spec.requestBodies,
                    responseBodies: result.spec.responseBodies,
                })),
            );
        });

        return apis;
    }

    parseMethodMap(methodMap: Record<string, unknown>): MethodParseResult[] {
        const parseResults: MethodParseResult[] = [];
        const supportedMethods = new Set<RequestMethod>(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);

        Object.entries(methodMap).forEach(([method, specMap]) => {
            const normalizedMethod = method.toUpperCase() as RequestMethod;
            if (!supportedMethods.has(normalizedMethod) || !isObject(specMap)) {
                return;
            }
            const specParseResult: SpecParseResult = this.parseSpecMap(specMap);
            parseResults.push({
                method: normalizedMethod,
                spec: specParseResult,
            });
        });

        return parseResults;
    }

    parseSpecMap(specMap: Record<string, unknown>): SpecParseResult {
        const tags = Array.isArray(specMap.tags)
            ? specMap.tags.filter((tag): tag is string => typeof tag === 'string')
            : [];
        const operationId = typeof specMap.operationId === 'string' ? specMap.operationId : '';
        const summary = typeof specMap.summary === 'string' ? specMap.summary : undefined;
        const description = typeof specMap.description === 'string' ? specMap.description : undefined;
        const rawParameters = Array.isArray(specMap.parameters) ? specMap.parameters.filter(isObject) : [];
        const parseParameter = (parameter: Record<string, unknown>) => {
            const schema = isObject(parameter.schema) ? parameter.schema : {};
            return {
                name: typeof parameter.name === 'string' ? parameter.name : '',
                required: parameter.required === true,
                type: typeof schema.type === 'string' ? schema.type : 'unknown',
                description: typeof parameter.description === 'string' ? parameter.description : undefined,
            };
        };
        const parameters: ApiParameter[] = rawParameters
            .filter((parameter) => parameter.in === 'query')
            .map(parseParameter);
        const variables: ApiVariable[] = rawParameters
            .filter((parameter) => parameter.in === 'path')
            .map(parseParameter);

        const requestBodies: ApiRequestBody[] =
            specMap.requestBody && isObject(specMap.requestBody) && 'content' in specMap.requestBody
                ? Object.entries(specMap.requestBody.content as Record<string, unknown>)
                      .map(([contentType, requestSchemaMap]) => {
                          if (
                              !isObject(requestSchemaMap) ||
                              !('schema' in requestSchemaMap) ||
                              !isObject(requestSchemaMap.schema)
                          ) {
                              return;
                          }

                          const schema = this.parseSchema(requestSchemaMap.schema);
                          if (!schema) return;
                          return {
                              contentType,
                              schema,
                          };
                      })
                      .filter((body) => body !== undefined)
                : [];

        const responseBodies: ApiResponseBody[] =
            specMap.responses && isObject(specMap.responses)
                ? Object.entries(specMap.responses)
                      .flatMap(([status, descriptionMap]) => {
                          if (
                              !isObject(descriptionMap) ||
                              !('content' in descriptionMap) ||
                              !isObject(descriptionMap.content)
                          ) {
                              return [];
                          }

                          return Object.entries(descriptionMap.content).map(([contentType, schemaMap]) => {
                              if (!isObject(schemaMap) || !('schema' in schemaMap) || !isObject(schemaMap.schema)) {
                                  return {
                                      status: parseInt(status),
                                      description:
                                          typeof descriptionMap.description === 'string'
                                              ? descriptionMap.description
                                              : '',
                                      contentType,
                                  };
                              }

                              const schema = this.parseSchema(schemaMap.schema);
                              return {
                                  status: parseInt(status),
                                  description:
                                      typeof descriptionMap.description === 'string' ? descriptionMap.description : '',
                                  contentType,
                                  type: schema?.type,
                                  schema,
                              };
                          });
                      })
                      .filter((body) => body !== undefined)
                : [];

        return {
            tags,
            operationId,
            summary,
            description,
            parameters,
            variables,
            requestBodies,
            responseBodies,
        };
    }

    initSchemaMap(schemaMap: Record<string, unknown>) {
        Object.entries(schemaMap).forEach(([schemaName, propertyMap]) => {
            if (!isObject(propertyMap)) return;
            this.schemaMap[schemaName] = {
                name: schemaName,
                type: typeof propertyMap.type === 'string' ? propertyMap.type : 'object',
                propertyMap: isObject(propertyMap.properties) ? propertyMap.properties : {},
            };
        });
    }

    private parseSchema(rawSchema: Record<string, unknown>): ApiSchema | undefined {
        const isArray = rawSchema.type === 'array';
        const source = isArray && isObject(rawSchema.items) ? rawSchema.items : rawSchema;

        if (typeof source.$ref === 'string') {
            const schemaName = source.$ref.replace('#/components/schemas/', '');
            const referencedSchema = this.schemaMap[schemaName];
            if (!referencedSchema) {
                return {
                    name: schemaName,
                    type: isArray ? 'array' : 'object',
                    propertyMap: { $ref: source.$ref },
                };
            }
            return {
                ...referencedSchema,
                type: isArray ? 'array' : referencedSchema.type,
            };
        }

        if (!isArray && !isObject(rawSchema.properties) && typeof rawSchema.type !== 'string') {
            return undefined;
        }
        return {
            name: typeof rawSchema.title === 'string' ? rawSchema.title : isArray ? 'Array item' : 'Inline schema',
            type: typeof rawSchema.type === 'string' ? rawSchema.type : 'object',
            propertyMap: isObject(source.properties) ? source.properties : {},
        };
    }
}
