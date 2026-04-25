import { createClient } from "redis";

const subscriber = createClient();

subscriber.connect();

subscriber.subscribe("__keyevent@0__:expired", async (key) => {
  console.log("expired:", key);

  if (key.startsWith("ticket:reserved:")) {
    const parts = key.split(":");

    const eventId = parts[3];

    const inventoryKey = `event:${eventId}:inventory`;

    const client = createClient();
      await client.connect();
      
    console.log (await client.get(inventoryKey))
    await client.incr(inventoryKey);
    console.log (await client.get(inventoryKey))

    console.log("ticket restored for event:", eventId);
  }
});