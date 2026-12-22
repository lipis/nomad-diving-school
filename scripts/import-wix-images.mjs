// One-off: download the photos the site uses from the old Wix site into public/images.
// Runs in GitHub Actions (see .github/workflows/import-images.yml).
import fs from 'node:fs/promises'

const wix = 'https://static.wixstatic.com/media/'
const images = {
  'logo.png': ['fe7778_832352d5fc944c13bc94e42fcda56349~mv2.png', 'fit/w_320,h_320'],
  'hero.jpg': ['fe7778_f46012204a604d29bfaaa58f90d100af~mv2.png', 'fit/w_1600,h_2000,q_85'],
  'try-scuba.jpg': ['fe7778_1b4e50cf944e4dcb916689509b6ff415~mv2.png', 'fit/w_1600,h_1600,q_85'],
  'open-water.jpg': ['fe7778_d31a25e81a3c4d188f7dd05d75226014~mv2.jpg', 'fit/w_1600,h_1600,q_85'],
  'advanced.jpg': ['fe7778_d405ca3523e4485fb322d60c71419f3b~mv2.jpg', 'fit/w_1600,h_1600,q_85'],
  'boat.jpg': ['fe7778_a968c4025b4d489cb895ae18d6c6a201.jpg', 'fit/w_2400,h_2400,q_85'],
  'fins.jpg': ['fe7778_a62f95c4670b4c83a2a2a7c35040a90b~mv2_d_4352_3264_s_4_2.jpg', 'fit/w_1600,h_1600,q_85'],
  'shop.jpg': ['fe7778_4583f01a279742b9b8b32f04b8af3a9b~mv2.jpg', 'fit/w_1600,h_1600,q_85'],
  'giankos.jpg': ['fe7778_3813fbb6ce934073af2de819b6591c74~mv2.jpg', 'fit/w_800,h_800,q_85'],
  'vivi.jpg': ['fe7778_c644b0c679d24ed2a1384c50d2cef901~mv2.jpg', 'fit/w_800,h_800,q_85'],
  'ssi.png': ['fe7778_993eaa4b92a2470386a3210e7d538428~mv2.jpg', 'fit/w_370,h_170'],
  'mares.png': ['fe7778_a8ef4b9b03fc456fb5e40ad6d8f0c113~mv2.png', 'fit/w_320,h_210'],
  'blue-oceans.png': ['fe7778_cc65b436c31940a9a8ceffc881264e66~mv2.png', 'fit/w_480,h_480'],
}

await fs.mkdir('public/images', { recursive: true })
for (const [name, [id, transform]] of Object.entries(images)) {
  const url = `${wix}${id}/v1/${transform}/${name}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await fs.writeFile(`public/images/${name}`, buf)
  console.log(`${name}\t${res.headers.get('content-type')}\t${buf.length} bytes`)
}
