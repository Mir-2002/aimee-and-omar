export type EmailStatus = "sent" | "failed" | "skipped";

export type Rsvp = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  /** normalized "first|last", unique per guest */
  nameKey: string;
  emailStatus: EmailStatus | null;
  createdAt: string;
  updatedAt: string;
};

export type NewRsvp = Pick<Rsvp, "firstName" | "lastName" | "email" | "nameKey">;

export interface RsvpStore {
  list(): Promise<Rsvp[]>;
  count(): Promise<number>;
  findByNameKey(nameKey: string): Promise<Rsvp | null>;
  create(input: NewRsvp): Promise<Rsvp>;
  update(id: string, patch: Partial<Pick<Rsvp, "email" | "firstName" | "lastName" | "emailStatus">>): Promise<void>;
  remove(id: string): Promise<void>;
  /** Name keys of everyone invited. An empty list means the RSVP is open to anyone (until capacity). */
  guestListKeys(): Promise<Set<string>>;
}
