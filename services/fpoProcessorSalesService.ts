// Service for FPO to sell to processors

export interface FPOSalesOffer {
  id: string;
  fpoId: string;
  fpoName: string;
  cropType: string;
  quantity: number; // in quintals
  quality: 'Organic' | 'Chemical Based';
  pricePerQuintal: number;
  totalValue: number;
  location: { lat: number; lng: number };
  warehouseId?: string;
  warehouseName?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
  processorId?: string;
  processorName?: string;
  notes?: string;
}

// In-memory storage
let salesOffers: FPOSalesOffer[] = [];

// Create a new sales offer from FPO to processors
export const createFPOSalesOffer = (offer: Omit<FPOSalesOffer, 'id' | 'createdAt' | 'status'>): FPOSalesOffer => {
  const newOffer: FPOSalesOffer = {
    ...offer,
    id: `fpo_sale_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  salesOffers.push(newOffer);
  return newOffer;
};

// Get all sales offers (for processors to view)
export const getAllFPOSalesOffers = (): FPOSalesOffer[] => {
  return salesOffers.filter(offer => offer.status === 'pending' || offer.status === 'accepted');
};

// Get sales offers by FPO ID
export const getFPOSalesOffers = (fpoId: string): FPOSalesOffer[] => {
  return salesOffers.filter(offer => offer.fpoId === fpoId);
};

// Get sales offer by ID
export const getSalesOfferById = (offerId: string): FPOSalesOffer | undefined => {
  return salesOffers.find(offer => offer.id === offerId);
};

// Processor accepts an offer
export const acceptFPOSalesOffer = (offerId: string, processorId: string, processorName: string): FPOSalesOffer | null => {
  const offer = salesOffers.find(o => o.id === offerId);
  if (!offer || offer.status !== 'pending') return null;
  
  offer.status = 'accepted';
  offer.processorId = processorId;
  offer.processorName = processorName;
  return offer;
};

// Processor rejects an offer
export const rejectFPOSalesOffer = (offerId: string): FPOSalesOffer | null => {
  const offer = salesOffers.find(o => o.id === offerId);
  if (!offer || offer.status !== 'pending') return null;
  
  offer.status = 'rejected';
  return offer;
};

// Mark offer as completed
export const completeFPOSalesOffer = (offerId: string): FPOSalesOffer | null => {
  const offer = salesOffers.find(o => o.id === offerId);
  if (!offer || offer.status !== 'accepted') return null;
  
  offer.status = 'completed';
  return offer;
};

// Delete an offer (FPO can delete their own pending offers)
export const deleteFPOSalesOffer = (offerId: string, fpoId: string): boolean => {
  const index = salesOffers.findIndex(o => o.id === offerId && o.fpoId === fpoId && o.status === 'pending');
  if (index === -1) return false;
  
  salesOffers.splice(index, 1);
  return true;
};

