const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

/**
 * Builds a standards-compliant multi-resolution ICO file wrapping PNG buffers.
 * Supported by all modern browsers (Chrome, Edge, Safari, Firefox) and Windows.
 */
function createIcoFromPngs(pngEntries) {
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0); // reserved
    header.writeUInt16LE(1, 2); // type: 1 = ICO
    header.writeUInt16LE(pngEntries.length, 4);

    const dirEntries = [];
    let offset = 6 + pngEntries.length * 16;

    for (const { size, buffer } of pngEntries) {
        const entry = Buffer.alloc(16);
        entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
        entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
        entry.writeUInt8(0, 2); // color palette
        entry.writeUInt8(0, 3); // reserved
        entry.writeUInt16LE(1, 4); // color planes
        entry.writeUInt16LE(32, 6); // bits per pixel
        entry.writeUInt32LE(buffer.length, 8); // image bytes
        entry.writeUInt32LE(offset, 12); // image offset
        dirEntries.push(entry);
        offset += buffer.length;
    }

    return Buffer.concat([header, ...dirEntries, ...pngEntries.map((e) => e.buffer)]);
}

async function generateAssets() {
    console.log('Generating Codiora Tech favicon set from public/images/logo/favicon.svg...');
    const svgPath = path.join(__dirname, '../public/images/logo/favicon.svg');
    const svgBuffer = fs.readFileSync(svgPath);

    // 1. Multi-resolution favicon.ico (16x16, 32x32, 48x48)
    const icoSizes = [16, 32, 48];
    const icoPngs = [];
    for (const size of icoSizes) {
        const buffer = await sharp(svgBuffer, { density: 384 })
            .resize(size, size)
            .png()
            .toBuffer();
        icoPngs.push({ size, buffer });
    }
    const icoBuffer = createIcoFromPngs(icoPngs);
    fs.writeFileSync(path.join(__dirname, '../public/favicon.ico'), icoBuffer);
    console.log('Created public/favicon.ico (16x16, 32x32, 48x48)');

    // 2. Standard icon.png (48x48)
    fs.writeFileSync(path.join(__dirname, '../public/icon.png'), icoPngs[2].buffer);
    console.log('Created public/icon.png (48x48)');

    // 3. Apple Touch Icon (180x180)
    await sharp(svgBuffer, { density: 384 })
        .resize(180, 180)
        .png()
        .toFile(path.join(__dirname, '../public/apple-touch-icon.png'));
    console.log('Created public/apple-touch-icon.png (180x180)');

    // 4. PWA Icons (192x192 & 512x512)
    await sharp(svgBuffer, { density: 384 })
        .resize(192, 192)
        .png()
        .toFile(path.join(__dirname, '../public/icon-192.png'));
    await sharp(svgBuffer, { density: 512 })
        .resize(512, 512)
        .png()
        .toFile(path.join(__dirname, '../public/icon-512.png'));
    console.log('Created public/icon-192.png & public/icon-512.png');

    // 5. Web Manifest synced to Codiora Tech dark-forest palette
    const manifest = {
        name: 'Codiora Tech',
        short_name: 'Codiora',
        description: 'Software Development & AI Engineering company based in Dhaka, Bangladesh',
        start_url: '/',
        display: 'standalone',
        background_color: '#17221B',
        theme_color: '#17221B',
        icons: [
            {
                src: '/images/logo/favicon.svg?v=3',
                sizes: 'any',
                type: 'image/svg+xml',
            },
            {
                src: '/icon-192.png?v=3',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png?v=3',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
    fs.writeFileSync(
        path.join(__dirname, '../public/site.webmanifest'),
        JSON.stringify(manifest, null, 2)
    );
    console.log('Updated public/site.webmanifest');
}

generateAssets().catch((err) => {
    console.error(err);
    process.exit(1);
});
