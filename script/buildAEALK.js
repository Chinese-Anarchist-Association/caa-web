import buildAEALK from 'auto-encrypt-and-level-key/node';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

buildAEALK({
    rootDir: path.join(__dirname, '../aealk'),
    outputDir: '../public/aealk',
    log: true,
    levelKeys: [
        ":)",
        "JchOUkkF6ZKyU03mEN9EACiXukxGW0ZfxbOqzH22QjiCJiDWrECls3",
        "MVSLlNDbzf9MqkhRovBB0TPqYgFMdq0IDaabs6NYsoXkVEM2GTHxDc",
        "gjmd8AmBoaBzzIoJD4BqftBIGyireLDQzqO4iCNZPErghO7KYz71mdgfKZrNJfRm2RZtrAZmvBf",
    ],
    doEnc:[
        {
            filePath: './t1.html',
            keyLevel: 1,
        },
        {
            filePath: './t2.html',
            keyLevel: 2,
        },
        {
            filePath: './t3.html',
            keyLevel: 3,
        }
    ],
});