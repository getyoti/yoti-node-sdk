import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { loadSync } from 'protobufjs';

function getFilesPathsRecursively(directory, origin) {
  return readdirSync(directory)
    .reduce((files, file) => {
      const absolute = join(directory, file);
      return [
        ...files,
        ...(statSync(absolute).isDirectory()
          ? getFilesPathsRecursively(absolute, origin || directory)
          : [relative(origin || directory, absolute)]),
      ];
    }, [])
    .filter((file) => file.endsWith('.proto'));
}

const definitionsPath = join(import.meta.dirname, 'definitions');
const definitionsFiles = getFilesPathsRecursively(definitionsPath).map((file) =>
  join(definitionsPath, file),
);

const root = loadSync(definitionsFiles);

export default root;
