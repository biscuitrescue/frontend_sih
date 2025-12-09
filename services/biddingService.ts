import { FarmerListing, Bid } from "../types";

// In-memory storage (in production, this would be a database)
let farmerListings: FarmerListing[] = [];
let allBids: Map<string, Bid[]> = new Map(); // Map of listingId -> bids

export const createFarmerListing = (listing: Omit<FarmerListing, 'id' | 'createdAt' | 'bids'>): FarmerListing => {
  const newListing: FarmerListing = {
    ...listing,
    id: `listing_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    bids: [],
    status: 'active',
  };
  
  farmerListings.push(newListing);
  allBids.set(newListing.id, []);
  return newListing;
};

export const getAllListings = (): FarmerListing[] => {
  return farmerListings
    .filter(listing => listing.status === 'active')
    .map(listing => ({
      ...listing,
      bids: allBids.get(listing.id) || [],
    }));
};

export const getFarmerListings = (farmerId: string): FarmerListing[] => {
  return farmerListings
    .filter(listing => listing.farmerId === farmerId)
    .map(listing => ({
      ...listing,
      bids: allBids.get(listing.id) || [],
    }));
};

export const getListingById = (listingId: string): FarmerListing | null => {
  const listing = farmerListings.find(l => l.id === listingId);
  if (!listing) return null;
  
  return {
    ...listing,
    bids: allBids.get(listingId) || [],
  };
};

export const createBid = (listingId: string, bid: Omit<Bid, 'id' | 'createdAt' | 'status'>): Bid => {
  const newBid: Bid = {
    id: `bid_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...bid,
  };
  
  const listingBids = allBids.get(listingId) || [];
  listingBids.push(newBid);
  allBids.set(listingId, listingBids);
  
  // Update listing
  const listing = farmerListings.find(l => l.id === listingId);
  if (listing) {
    listing.bids = listingBids;
  }
  
  return newBid;
};

export const acceptBid = (listingId: string, bidId: string): boolean => {
  const listing = farmerListings.find(l => l.id === listingId);
  const listingBids = allBids.get(listingId) || [];
  const bid = listingBids.find(b => b.id === bidId);
  
  if (!listing || !bid) return false;
  
  // Accept the bid
  bid.status = 'accepted';
  
  // Reject other bids
  listingBids
    .filter(b => b.id !== bidId)
    .forEach(b => b.status = 'rejected');
  
  // Close the listing
  listing.status = 'sold';
  listing.bids = listingBids;
  
  return true;
};

export const rejectBid = (listingId: string, bidId: string): boolean => {
  const listingBids = allBids.get(listingId) || [];
  const bid = listingBids.find(b => b.id === bidId);
  if (!bid) return false;
  
  bid.status = 'rejected';
  const listing = farmerListings.find(l => l.id === listingId);
  if (listing) {
    listing.bids = listingBids;
  }
  
  return true;
};

export const getFPOBids = (fpoId: string): Bid[] => {
  const allBidsList: Bid[] = [];
  allBids.forEach((bids) => {
    allBidsList.push(...bids.filter(bid => bid.fpoId === fpoId));
  });
  return allBidsList;
};

export const closeListing = (listingId: string): boolean => {
  const listing = farmerListings.find(l => l.id === listingId);
  if (!listing) return false;
  
  listing.status = 'closed';
  return true;
};

