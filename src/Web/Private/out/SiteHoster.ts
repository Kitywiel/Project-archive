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