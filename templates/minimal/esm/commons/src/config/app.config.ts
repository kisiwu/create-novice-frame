const parsedPort = Number(process.env.PORT);

export const PORT: number =
  process.env.PORT && Number.isInteger(parsedPort) && parsedPort > 0
    ? parsedPort
    : 3000;

export const HOST: string = (
  process.env.HOST || `http://localhost:${PORT}`
).replace(/\/+$/, "");
