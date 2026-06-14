import { Api, ApiParameter, ApiResponseBody, ApiVariable, RequestMethod } from './document.models';

export const parseApiDocument = (apiDocument: Record<string, unknown>): Api[] => {
    const apis: Api[] = [];
    Object.entries(apiDocument.paths as Record<string, unknown>).forEach(([path, methodMap]) => {
        const methodParseResults = parseMethodMap(methodMap as Record<string, unknown>);
        apis.push(
            ...methodParseResults.map((result) => ({
                path: path.substring(1),
                method: result.method,
                tags: result.spec.tags,
                operationId: result.spec.operationId,
                parameters: result.spec.parameters,
                variables: result.spec.variables,
                responses: result.spec.responses,
            })),
        );
    });

    return apis;
};

interface MethodParseResult {
    method: RequestMethod;
    spec: SpecParseResult;
}
const parseMethodMap = (methodMap: Record<string, unknown>): MethodParseResult[] => {
    return Object.entries(methodMap).map(([method, specMap]) => {
        const specParseResult: SpecParseResult = parseSpecMap(specMap as Record<string, unknown>);
        return {
            method: method.toUpperCase() as RequestMethod,
            spec: specParseResult,
        };
    });
};

interface SpecParseResult {
    tags: string[];
    operationId: string;
    parameters: ApiParameter[];
    variables: ApiVariable[];
    responses: ApiResponseBody[];
}
const parseSpecMap = (specMap: Record<string, unknown>): SpecParseResult => {
    const tags = specMap.tags as string[];
    const operationId = specMap.operationId as string;

    const parameters: ApiParameter[] = specMap.parameters
        ? (specMap.parameters as Record<string, unknown>[]).map((param) => ({
              name: param.name as string,
              required: param.required as boolean,
              type: (param.schema as Record<string, unknown>).type as string,
          }))
        : [];

    const variables: ApiVariable[] = specMap.variables
        ? (specMap.variables as Record<string, unknown>[]).map((variable) => ({
              name: variable.name as string,
              required: variable.required as boolean,
              type: (variable.schema as Record<string, unknown>).type as string,
          }))
        : [];

    const responses: ApiResponseBody[] = Object.entries(specMap.responses as Record<string, unknown>).map(
        ([status, rawResponseMap]) => {
            const responseMap = rawResponseMap as Record<string, unknown>;
            return {
                status: parseInt(status),
                description: responseMap.description as string,
                type: responseMap.content ? Object.values(responseMap.content)[0].schema.type : undefined,
                ref: responseMap.content ? Object.values(responseMap.content)[0].schema.$ref : undefined,
            };
        },
    );

    return {
        tags,
        operationId,
        parameters,
        variables,
        responses,
    };
};
