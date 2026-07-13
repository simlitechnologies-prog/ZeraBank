import {
  createRng,
  pick,
  randomInt,
  randomDateWithinDays,
} from "@/lib/seeded-random";
import type { User } from "@/types";

// Common German first names (most popular 2020-2025)
const FIRST_NAMES = [
  "Emilia",
  "Mia",
  "Emma",
  "Hannah",
  "Lina",
  "Mila",
  "Ella",
  "Klara",
  "Lea",
  "Sophie",
  "Noah",
  "Matteo",
  "Finn",
  "Leon",
  "Paul",
  "Felix",
  "Lukas",
  "Elias",
  "Ben",
  "Jonas",
  "Marie",
  "Anna",
  "Laura",
  "Lena",
  "Julia",
  "Sarah",
  "Lisa",
  "Katharina",
  "Johanna",
  "Luisa",
  "Maximilian",
  "Alexander",
  "Christian",
  "Thomas",
  "Michael",
  "Andreas",
  "Stefan",
  "Jürgen",
  "Dieter",
  "Hans",
  "Sabine",
  "Petra",
  "Andrea",
  "Monika",
  "Ursula",
  "Claudia",
  "Anja",
  "Kerstin",
  "Martina",
  "Nicole",
];

// Common German surnames
const LAST_NAMES = [
  "Schmidt",
  "Müller",
  "Weber",
  "Wagner",
  "Becker",
  "Hoffmann",
  "Schäfer",
  "Fischer",
  "Meyer",
  "Klein",
  "Schulz",
  "Koch",
  "Richter",
  "Bauer",
  "Wolf",
  "Neumann",
  "Zimmermann",
  "Braun",
  "Schwarz",
  "König",
  "Schuster",
  "Lehmann",
  "Krüger",
  "Lange",
  "Hartmann",
  "Frank",
  "Otto",
  "Peters",
  "Keller",
  "Herrmann",
];

// German area codes
const AREA_CODES = [
  "30",
  "40",
  "69",
  "211",
  "221",
  "331",
  "341",
  "361",
  "381",
  "391",
];

export function generateUsers(count = 100): User[] {
  const rng = createRng(42);
  const users: User[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = pick(rng, FIRST_NAMES);
    const lastName = pick(rng, LAST_NAMES);
    const createdAt = randomDateWithinDays(rng, 900);
    const areaCode = pick(rng, AREA_CODES);
    const phoneNumber = `${randomInt(rng, 100, 999)}${randomInt(rng, 1000, 9999)}`;

    users.push({
      id: `usr_${(i + 1).toString().padStart(4, "0")}`,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@zerabank.de`,
      phone: `+49 ${areaCode} ${phoneNumber}`,
      role:
        i === 0
          ? "customer"
          : pick(rng, [
              "customer",
              "customer",
              "customer",
              "customer",
              "support",
            ]),
      kycStatus: pick(rng, [
        "verified",
        "verified",
        "verified",
        "pending",
        "unverified",
      ]),
      twoFactorEnabled: rng() > 0.4,
      createdAt: createdAt.toISOString(),
      lastLoginAt: randomDateWithinDays(rng, 14).toISOString(),
    });
  }
  return users;
}

export const mockUsers = generateUsers(100);

// Current user with German name
export const currentUser: User = {
  ...mockUsers[0],
  firstName: "Klaus",
  lastName: "Weber",
  email: "klaus.weber@zerabank.de",
  role: "customer",
  kycStatus: "verified",
  twoFactorEnabled: true,
  phone: "+49 221 1234567",
};
