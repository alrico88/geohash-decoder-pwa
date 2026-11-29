import ngeohash from 'ngeohash';
import bboxPolygon from '@turf/bbox-polygon';

export const {encode, decode} = ngeohash;

export function getBoundsFromHash(geohash) {
  return ngeohash.decode_bbox(geohash);
}

// ngeohash bbox is [minLat, minLon, maxLat, maxLon]; turf wants lon first.
export function getPolygonFromHash(geohash) {
  const [minLat, minLon, maxLat, maxLon] = getBoundsFromHash(geohash);
  return bboxPolygon([minLon, minLat, maxLon, maxLat]);
}

export function encodeAllPrecisions(latitude, longitude) {
  const list = [];
  for (let i = 1; i <= 12; i++) {
    const encoded = encode(latitude, longitude, i);
    const [minLat, minLon, maxLat, maxLon] = getBoundsFromHash(encoded);
    list.push({
      precision: i,
      geohash: encoded,
      bbox: [minLon, minLat, maxLon, maxLat],
      polygon: bboxPolygon([minLon, minLat, maxLon, maxLat]),
    });
  }
  return list;
}
