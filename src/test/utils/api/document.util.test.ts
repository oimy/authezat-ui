import { parseApiDocument } from "@utils/api/document.util";
import apiDocumentJson from "./files/sample-api-doc.json";

describe("parseApiDocument", () => {
    it("should parse the API document correctly", () => {
        parseApiDocument(apiDocumentJson);
    });
});
