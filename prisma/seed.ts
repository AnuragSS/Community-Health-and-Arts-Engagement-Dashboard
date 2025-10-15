import { PrismaClient } from "@prisma/client"; // ✅ fixed import path

const prisma = new PrismaClient();

async function main() {
  // Seed sample users
  await prisma.user.createMany({
    data: [
      { name: "Alice Example", email: "alice@example.com", password: null },
      { name: "Bob Sample", email: "bob@example.com", password: null },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });