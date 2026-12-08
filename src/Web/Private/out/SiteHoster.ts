// ╻━━━━━━━━━━━━━╻━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╻
// ┃   /\___/\   ┃ This fluffy file is part of Project-Archive.                     ┃
// ┃  (  ^w^  )  ┃ Licensed under the GNU AGPL v3.                                  ┃
// ┃  /|  ♥  |\  ┃ We appreciate a little credit for our cute fluffy files!         ┃
// ┃ (_|     |_) ┃ SPDX-License-Identifier: AGPL-3.0-only                           ┃
// ┃    U---U    ┃ Please don't leave too much fur, this file is already too fluffy.┃
// ╹━━━━━━━━━━━━━╹━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╹

import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export function SiteHost(express: any, port: number) {
  const app = express()

  app.set('port', port)

  app.use(express.static(path.join(__dirname, '../../Public/Site')))

  app.listen(app.get('port'))
}