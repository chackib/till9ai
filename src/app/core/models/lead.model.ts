export interface Lead {
  id: string;
  name: string;
  businessType: string;
  email: string | null;
  phone: string | null;
  problem: string;
  preferredContact: string | null;
  language: string | null;
  status: string;
  createdAt: string;
}
