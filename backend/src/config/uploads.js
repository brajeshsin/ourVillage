import { fileURLToPath } from "node:url";

const uploadsDirectory = fileURLToPath(new URL("../../uploads/", import.meta.url));

export default uploadsDirectory;
