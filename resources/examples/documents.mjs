import {normalizeDocument, formatDocument, validateDocument, getDocumentType} from '@lostlibrary/br-documents';

for (const input of ['52998224725', '11222333000181', '12abc34501de35']) {
  console.log({input, normalized: normalizeDocument(input), formatted: formatDocument(input), valid: validateDocument(input), type: getDocumentType(input)});
}
