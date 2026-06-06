export const parseQuery = (request: Request): Record<string, unknown> => {
    return Object.fromEntries(new URL(request.url).searchParams);
};
