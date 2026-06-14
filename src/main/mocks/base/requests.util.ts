export const parseQuery = (request: Request): Record<string, unknown> => {
    const searchParams = new URL(request.url).searchParams;
    const query: Record<string, unknown> = {};

    searchParams.forEach((value, key) => {
        if (Object.prototype.hasOwnProperty.call(query, key)) {
            const existingValue = query[key];

            if (Array.isArray(existingValue)) {
                existingValue.push(value);
            } else {
                query[key] = [existingValue, value];
            }
        } else {
            query[key] = value;
        }
    });

    return query;
};
