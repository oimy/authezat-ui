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
            apis.push(
                ...methodParseResults.map((result) => ({
                    path: path.substring(1),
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

        Object.entries(methodMap).forEach(([method, specMap]) => {
            if (!isObject(specMap)) {
                return;
            }
            const specParseResult: SpecParseResult = this.parseSpecMap(specMap);
            parseResults.push({
                method: method.toUpperCase() as RequestMethod,
                spec: specParseResult,
            });
        });

        return parseResults;
    }

    parseSpecMap(specMap: Record<string, unknown>): SpecParseResult {
        const tags = specMap.tags as string[];
        const operationId = specMap.operationId as string;
        const summary = specMap.summary as string;
        const description = specMap.description as string;

        const parameters: ApiParameter[] = specMap.parameters
            ? (specMap.parameters as Record<string, unknown>[])
                  .filter((param) => param.in === 'query')
                  .map((param) => ({
                      name: param.name as string,
                      required: param.required as boolean,
                      type: (param.schema as Record<string, unknown>).type as string,
                      description: param.description as string,
                  }))
            : [];

        const variables: ApiVariable[] = specMap.parameters
            ? (specMap.parameters as Record<string, unknown>[])
                  .filter((param) => param.in === 'path')
                  .map((param) => ({
                      name: param.name as string,
                      required: param.required as boolean,
                      type: (param.schema as Record<string, unknown>).type as string,
                      description: param.description as string,
                  }))
            : [];

        const requestBodies: ApiRequestBody[] =
            specMap.requestBody && isObject(specMap.requestBody) && 'content' in specMap.requestBody
                ? Object.entries(specMap.requestBody.content as Record<string, unknown>)
                      .map(([contentType, requestSchemaMap]) => {
                          if (
                              !isObject(requestSchemaMap) ||
                              !('schema' in requestSchemaMap) ||
                              !isObject(requestSchemaMap.schema) ||
                              !('$ref' in requestSchemaMap.schema) ||
                              !(typeof requestSchemaMap.schema.$ref === 'string')
                          ) {
                              return;
                          }

                          const schemaName = requestSchemaMap.schema.$ref.replace('#/components/schemas/', '');
                          return {
                              contentType,
                              schema: this.schemaMap[schemaName],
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
                                      description: descriptionMap.description as string,
                                      contentType,
                                  };
                              }

                              let schemaName = '';
                              let type = '';
                              if (
                                  'items' in schemaMap.schema &&
                                  isObject(schemaMap.schema.items) &&
                                  '$ref' in schemaMap.schema.items &&
                                  typeof schemaMap.schema.items.$ref === 'string'
                              ) {
                                  type = schemaMap.schema.type as string;
                                  schemaName = schemaMap.schema.items.$ref.replace('#/components/schemas/', '');
                              } else if ('$ref' in schemaMap.schema && typeof schemaMap.schema.$ref === 'string') {
                                  type = 'object';
                                  schemaName = schemaMap.schema.$ref.replace('#/components/schemas/', '');
                              }

                              if (!schemaName) {
                                  return {
                                      status: parseInt(status),
                                      description: descriptionMap.description as string,
                                      contentType,
                                  };
                              }
                              return {
                                  status: parseInt(status),
                                  description: descriptionMap.description as string,
                                  contentType,
                                  type,
                                  schema: this.schemaMap[schemaName],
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
            if (!isObject(propertyMap) || this.hasNestedSchema(propertyMap)) {
                return;
            }

            const type = propertyMap.type as string;
            if (!isObject(propertyMap.properties)) {
                return;
            }
            const parsedPropertyMap: Record<string, unknown> = this.parseSchemaPropertyMap(propertyMap.properties);
            this.schemaMap[schemaName] = {
                name: schemaName,
                type,
                propertyMap: parsedPropertyMap,
            };
        });
        Object.entries(schemaMap).forEach(([schemaName, propertyMap]) => {
            if (!isObject(propertyMap) || !this.hasNestedSchema(propertyMap)) {
                return;
            }

            const type = propertyMap.type as string;
            if (!isObject(propertyMap.properties)) {
                return;
            }
            const parsedPropertyMap: Record<string, unknown> = this.parseNestedSchemaPropertyMap(
                propertyMap.properties,
            );
            this.schemaMap[schemaName] = {
                name: schemaName,
                type,
                propertyMap: parsedPropertyMap,
            };
        });
    }

    hasNestedSchema(propertyMap: Record<string, unknown>): boolean {
        return Object.values(propertyMap.properties as Record<string, unknown>).some(
            (fieldMap) =>
                isObject(fieldMap) &&
                'items' in fieldMap &&
                isObject(fieldMap.items) &&
                '$ref' in fieldMap.items &&
                typeof fieldMap.items.$ref === 'string',
        );
    }

    parseSchemaPropertyMap(propertyMap: Record<string, unknown>): Record<string, unknown> {
        const parsedPropertyMap: Record<string, unknown> = {};

        Object.entries(propertyMap).forEach(([name, fieldMap]) => {
            if (!isObject(fieldMap)) {
                parsedPropertyMap[name] = fieldMap;
                return;
            }
            if (!('items' in fieldMap) || !isObject(fieldMap.items) || !('$ref' in fieldMap.items)) {
                parsedPropertyMap[name] = fieldMap;
                return;
            }
            if (typeof fieldMap.items.$ref !== 'string') {
                parsedPropertyMap[name] = fieldMap;
                return;
            }
        });

        return parsedPropertyMap;
    }

    parseNestedSchemaPropertyMap(propertyMap: Record<string, unknown>): Record<string, unknown> {
        const parsedPropertyMap: Record<string, unknown> = {};

        Object.entries(propertyMap).forEach(([name, fieldMap]) => {
            if (!isObject(fieldMap)) {
                parsedPropertyMap[name] = fieldMap;
                return;
            }
            if (!('items' in fieldMap) || !isObject(fieldMap.items) || !('$ref' in fieldMap.items)) {
                parsedPropertyMap[name] = fieldMap;
                return;
            }
            if (typeof fieldMap.items.$ref !== 'string') {
                parsedPropertyMap[name] = fieldMap;
                return;
            }

            const schemaName: string = fieldMap.items.$ref.replace('#/components/schemas/', '');
            const nestedSchemaMap = this.schemaMap[schemaName];
            console.log(nestedSchemaMap);
            if (
                !isObject(nestedSchemaMap) ||
                !('propertyMap' in nestedSchemaMap) ||
                !isObject(nestedSchemaMap.propertyMap)
            ) {
                parsedPropertyMap[name] = fieldMap;
                return;
            }

            if (fieldMap.type === 'array') {
                parsedPropertyMap[name] = [this.parseSchemaPropertyMap(nestedSchemaMap.propertyMap)];
                return;
            }
            parsedPropertyMap[name] = this.parseSchemaPropertyMap(nestedSchemaMap.propertyMap);
        });
        return parsedPropertyMap;
    }
}
