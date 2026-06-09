import 'dotenv/config';
import Koa from 'koa';
import cors from '@koa/cors';
import bodyParser from 'koa-bodyparser';
import { analyzeRouter } from './routes/analyze';

const app = new Koa();
const PORT = Number(process.env['PORT'] ?? 4000);

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(bodyParser());
app.use(analyzeRouter.routes());
app.use(analyzeRouter.allowedMethods());

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
