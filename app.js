const expess = require('express');
const app = expess();

app.get('/', (req, res) => {
  res.send('this is the DevOps page!!, for c1/cd pipeline');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
