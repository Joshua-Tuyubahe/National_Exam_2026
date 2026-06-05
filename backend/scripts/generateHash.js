const bcrypt = require('bcrypt');

bcrypt.hash('admin123', 10).then(async (hash) => {
  console.log('HASH:', hash);
  const valid = await bcrypt.compare('admin123', hash);
  console.log('VALID:', valid);
});
