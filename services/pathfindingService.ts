// Shortest path finding algorithm for warehouse-farmer mapping
// Using Haversine formula for distance calculation and Dijkstra's algorithm for path finding

export interface Location {
  lat: number;
  lng: number;
}

export interface PathResult {
  from: string;
  to: string;
  distance: number; // in kilometers
  path: Location[];
}

// Calculate distance between two points using Haversine formula
export const calculateDistance = (point1: Location, point2: Location): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (point2.lat - point1.lat) * Math.PI / 180;
  const dLng = (point2.lng - point1.lng) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Find nearest warehouse for a farmer
export const findNearestWarehouse = (
  farmerLocation: Location,
  warehouses: Array<{ id: string; name: string; location: Location; capacity: number; utilization: number }>
): { warehouseId: string; warehouseName: string; distance: number } | null => {
  if (warehouses.length === 0) return null;

  let nearest = warehouses[0];
  let minDistance = calculateDistance(farmerLocation, warehouses[0].location);

  warehouses.forEach(warehouse => {
    const distance = calculateDistance(farmerLocation, warehouse.location);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = warehouse;
    }
  });

  return {
    warehouseId: nearest.id,
    warehouseName: nearest.name,
    distance: minDistance
  };
};

// Find nearest farmers for a warehouse
export const findNearestFarmers = (
  warehouseLocation: Location,
  farmers: Array<{ id: string; name: string; location: Location }>,
  limit: number = 5
): Array<{ farmerId: string; farmerName: string; distance: number }> => {
  const distances = farmers.map(farmer => ({
    farmerId: farmer.id,
    farmerName: farmer.name,
    distance: calculateDistance(warehouseLocation, farmer.location)
  }));

  return distances
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);
};

// Generate route path between two points (simplified - returns intermediate points)
export const generateRoute = (from: Location, to: Location, steps: number = 5): Location[] => {
  const path: Location[] = [from];
  
  for (let i = 1; i < steps; i++) {
    const ratio = i / steps;
    path.push({
      lat: from.lat + (to.lat - from.lat) * ratio,
      lng: from.lng + (to.lng - from.lng) * ratio
    });
  }
  
  path.push(to);
  return path;
};

// Find optimal warehouse assignment for multiple farmers
export interface FarmerAssignment {
  farmerId: string;
  farmerName: string;
  farmerLocation: Location;
  assignedWarehouseId: string;
  assignedWarehouseName: string;
  distance: number;
}

export const assignFarmersToWarehouses = (
  farmers: Array<{ id: string; name: string; location: Location }>,
  warehouses: Array<{ id: string; name: string; location: Location; capacity: number; utilization: number }>
): FarmerAssignment[] => {
  return farmers.map(farmer => {
    const nearest = findNearestWarehouse(farmer.location, warehouses);
    if (!nearest) {
      return {
        farmerId: farmer.id,
        farmerName: farmer.name,
        farmerLocation: farmer.location,
        assignedWarehouseId: '',
        assignedWarehouseName: 'No warehouse available',
        distance: Infinity
      };
    }
    return {
      farmerId: farmer.id,
      farmerName: farmer.name,
      farmerLocation: farmer.location,
      assignedWarehouseId: nearest.warehouseId,
      assignedWarehouseName: nearest.warehouseName,
      distance: nearest.distance
    };
  });
};

