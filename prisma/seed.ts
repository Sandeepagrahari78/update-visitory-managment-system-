import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.organization.deleteMany({})

  const org1 = await prisma.organization.create({
    data: {
      name: "City General Hospital",
      type: "HOSPITAL"
    }
  })

  const org2 = await prisma.organization.create({
    data: {
      name: "State University",
      type: "COLLEGE"
    }
  })

  console.log("Seeded default organizations:", { org1, org2 })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
