
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const inputDir = path.resolve('public/images')
const outputDir = path.resolve('optimized-images')

async function getImages(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      files.push(...await getImages(fullPath))
    } else if (/\.(jpg|jpeg|png)$/i.test(entry.name)) {
      files.push(fullPath)
    }
  }

  return files
}

async function main() {
  const images = await getImages(inputDir)

  const missing = []

  for (const imagePath of images) {
    const relativePath = path.relative(inputDir, imagePath)
    const parsed = path.parse(relativePath)

    const outputPath = path.join(
      outputDir,
      parsed.dir,
      `${parsed.name}.webp`
    )

    try {
      await fs.access(outputPath)
    } catch {
      missing.push({ imagePath, outputPath })
    }
  }

  console.log(`Original images: ${images.length}`)
  console.log(`Already optimized: ${images.length - missing.length}`)
  console.log(`Missing WebP files: ${missing.length}\n`)

  let successful = 0
  let failed = 0
  let optimizedTotal = 0

  for (const item of missing) {
    try {
      await fs.mkdir(path.dirname(item.outputPath), {
        recursive: true,
      })

      await sharp(item.imagePath)
        .rotate()
        .resize({
          width: 1800,
          height: 2400,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 84, effort: 6 })
        .toFile(item.outputPath)

      const stats = await fs.stat(item.outputPath)
      optimizedTotal += stats.size
      successful++

      console.log(`SUCCESS: ${path.relative(inputDir, item.imagePath)}`)
    } catch (error) {
      failed++
      console.error(
        `FAILED: ${item.imagePath}\n${error.message}\n`
      )
    }
  }

  console.log('\n--- RETRY SUMMARY ---')
  console.log(`Successfully converted: ${successful}`)
  console.log(`Failed: ${failed}`)
  console.log(
    `New WebP size: ${(optimizedTotal / 1024 / 1024).toFixed(2)} MB`
  )
}

main().catch(console.error)
