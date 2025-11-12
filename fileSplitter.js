const fs = require('fs')
const path = require('path')


const SOURCE_DIR = process.cwd();
const ITEMS_PER_FOLDER = 50

async function organizeFile() {
    try {
        const allItems = await fs.promises.readdir(SOURCE_DIR)

        const files = allItems.filter((item) => {
            const fullPath = path.join(SOURCE_DIR, item)

            const isFile = fs.lstatSync(fullPath).isFile()

            return (
                isFile && !item.startsWith("vid_") && item !== path.basename(__filename)
            )
        })

        if (files.length === 0) {
            console.log("No Files found to organize")
            return
        }

        let folderIndex = 1;

        for (let i = 0; i < files.length; i += ITEMS_PER_FOLDER) {
            const chunk = files.slice(i, i + ITEMS_PER_FOLDER)
            const subfolderName = `vid_${folderIndex}`

            const subfolderPath = path.join(SOURCE_DIR, subfolderName)

            if (!fs.existsSync(subfolderPath)) {
                await fs.promises.mkdir(subfolderPath)
            }

            for (const file of chunk) {
                const oldPath = path.join(SOURCE_DIR, file)
                const newPath = path.join(subfolderPath, file)

                try {
                    await fs.promises.rename(oldPath, newPath)
                } catch (error) {
                    console.log(`Error moving file ${file}`, error)
                }
            }

            console.log(`Moved ${chunk.length} files to ${subfolderName}`)
            folderIndex++
        }


    } catch (error) {
        console.log(error)
    }
}

organizeFile();