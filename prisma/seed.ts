import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const shayaris = [
    {
      content: "हज़ारों ख़्वाहिशें ऐसी कि हर ख़्वाहिश पे दम निकले,\nबहुत निकले मिरे अरमान लेकिन फिर भी कम निकले।",
      translation: "Thousands of desires, each worth dying for,\nMany of my desires were fulfilled, yet I feel they were too few.",
      author: "Mirza Ghalib"
    },
    {
      content: "दिल-ए-नादाँ तुझे हुआ क्या है,\nआख़िर इस दर्द की दवा क्या है।",
      translation: "Oh naive heart, what has happened to you?\nAfter all, what is the cure for this pain?",
      author: "Mirza Ghalib"
    },
    {
      content: "कोई उम्मीद बर नहीं आती,\nकोई सूरत नज़र नहीं आती।",
      translation: "No hope comes to fruition,\nNo solution comes into sight.",
      author: "Mirza Ghalib"
    },
    {
      content: "होश वालों को ख़बर क्या बे-ख़ुदी क्या चीज़ है,\nइश्क़ कीजे फिर समझिए ज़िंदगी क्या चीज़ है।",
      translation: "What do the sensible know of what intoxication is?\nFall in love, then you will understand what life is.",
      author: "Nida Fazli"
    },
    {
      content: "तुम इतना जो मुस्कुरा रहे हो,\nक्या ग़म है जिसको छुपा रहे हो।",
      translation: "You are smiling so much,\nWhat sorrow are you trying to hide?",
      author: "Kaifi Azmi"
    }
  ]

  console.log(`Start seeding...`)
  for (const s of shayaris) {
    const shayari = await prisma.shayari.create({
      data: s,
    })
    console.log(`Created shayari with id: ${shayari.id}`)
  }
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })