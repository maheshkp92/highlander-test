import { Client } from "@elastic/elasticsearch";

// connect to your elasticsearch cluster
const client = new Client({
    node: "http://localhost:9200", // or docker service name if using docker-compose
    auth: {
        username: "elastic",
        password: "changeme", // replace with real credentials
    },
});

export async function checkConnection(): Promise<void> {
    try {
        const health = await client.cluster.health({});
        console.log("Elasticsearch cluster health:", health);
    } catch (err) {
        console.error("Error connecting to Elasticsearch:", err);
    }
}

checkConnection();

export default client;