// mqtt_mongo.js

const mqtt = require('mqtt');
const { MongoClient, ServerApiVersion } = require('mongodb');

const broker = 'mqtt://test.mosquitto.org';
const user = '';
const pw = '';

const uri = "mongodb+srv://Mikokulkuri:Rusetti1@cluster0.r5lni.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function main() {
  await client.connect();
  console.log("MongoDB connected...");

  const db = client.db("Sensoridata");
  const collection = db.collection("Sensoridata");

  const mq = mqtt.connect(broker, {
    username: user,
    password: pw
  });

  mq.on('connect', () => {
    console.log('Connected to MQTT broker');
    mq.subscribe('automaatio/#');
  });

  mq.on('message', async (topic, message) => {
    try {
      const obj = JSON.parse(message.toString('utf8'));
      console.log(obj.Time, obj.T, obj.H, obj.DP, obj.pCount);
      await collection.insertOne(obj);
      console.log('An entry was inserted successfully');
    } catch (error) {
      console.error('Failed to process message:', error);
    }
  });
}

main().catch(console.error);
