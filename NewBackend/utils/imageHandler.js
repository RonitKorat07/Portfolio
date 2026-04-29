import fs from 'fs';
import path from 'path';

/**
 * Saves a base64 image to the filesystem.
 * @param {string} base64String - The base64 image string.
 * @param {string} folderPath - The folder to save the image (e.g., 'uploads/projects').
 * @param {string} prefix - Filename prefix (e.g., 'project').
 * @returns {string|null} - The relative file path or null if failed.
 */
export const saveBase64Image = (base64String, folderPath, prefix) => {
    try {
        if (!base64String) return null;

        const matches = base64String.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);

        if (!matches || matches.length !== 3) {
            throw new Error('Invalid base64 string');
        }

        let extension = matches[1];
        if (extension === 'svg+xml') {
            extension = 'svg';
        }
        const imageData = matches[2];
        const buffer = Buffer.from(imageData, 'base64');

        const fileName = `${prefix}_${Date.now()}.${extension}`;
        const relativePath = path.join(folderPath, fileName);
        const absolutePath = path.join(process.cwd(), relativePath);

        fs.writeFileSync(absolutePath, buffer);

        return relativePath.replace(/\\/g, '/');
    } catch (error) {
        console.error('Image Saving Error:', error);
        return null;
    }
};
