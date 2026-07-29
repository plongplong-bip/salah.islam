import { KAABA_COORDS } from '../utils/constants';
import { QiblaData } from '../types';

const toRadians = (deg: number) => (deg * Math.PI) / 180;
const toDegrees = (rad: number) => (rad * 180) / Math.PI;

export const calculateQibla = (latitude: number, longitude: number): QiblaData => {
  const lat1 = toRadians(latitude);
  const lon1 = toRadians(longitude);
  const lat2 = toRadians(KAABA_COORDS.latitude);
  const lon2 = toRadians(KAABA_COORDS.longitude);

  const dLon = lon2 - lon1;

  const y = Math.sin(dLon);
  const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLon);
  const bearing = (toDegrees(Math.atan2(y, x)) + 360) % 360;

  const earthRadiusKm = 6371;
  const dLat = lat2 - lat1;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return {
    direction: bearing,
    distanceKm: Number((earthRadiusKm * c).toFixed(1)),
  };
};
