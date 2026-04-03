import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const org = await prisma.organization.create({
    data: {
      name: "Global Tech Headquarters",
      type: "CORPORATE"
    }
  })
  console.log("Added Corporate Org:", org)
}

main().finally(() => prisma.$disconnect())
