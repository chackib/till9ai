import { ContactRequest } from '../models/contact-request.model';

/** Implement this contract with Firestore when Firebase is connected. */
export abstract class LeadRepository {
  abstract create(request: ContactRequest): Promise<string>;
}
