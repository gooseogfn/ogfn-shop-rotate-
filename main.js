const fastify = require('fastify')({
  logger: {
    level: 'error' // only errors, no info logs like listening messages
  }
});
const fs = require('fs');
const path = require('path');

const shopRotation = 24 * 60 * 60 * 1000; // 24 hours

const itemsPath = path.join(__dirname, 'item.json');
const catalogPath = ""C: \Users\jacks\Music\reality\Config\catalog_config.json"";

const loadJSON = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));
const saveJSON = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
};

const updateShop = () => {
  if (!fs.existsSync(itemsPath)) {
    return; // silent if missing
  }
  if (!fs.existsSync(catalogPath)) {
    console.error(`[ERROR] Catalog file missing at ${catalogPath}`);
    return;
  }

  const itemsData = loadJSON(itemsPath);
  const catalogData = loadJSON(catalogPath);

  const keys = ['daily1','daily2','daily3','daily4','daily5','daily6','featured1','featured2'];

  keys.forEach(key => {
    if (itemsData[key]) {
      catalogData[key] = itemsData[key];
    }
  });

  saveJSON(catalogPath, catalogData);

  console.log('[Shop] Catalog updated from item.json successfully.');
};

fastify.get('/shop', async (request, reply) => {
  if (!fs.existsSync(catalogPath)) {
    reply.status(500).send('Catalog file not found.');
    return;
  }

  const catalog = loadJSON(catalogPath);
  reply.send(catalog);
});

const startServer = async () => {
  try {
    // Listen silently, no host log printed
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    // NO console.log here, so no localhost message!
    updateShop();
    setInterval(updateShop, shopRotation);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

startServer();
