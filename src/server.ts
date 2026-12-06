import { app } from "./app";
import { readConfig } from "./config/env";

const { port } = readConfig();

app.listen(port, () => {
  console.log(`Splitwise API listening on port ${port}`);
});
