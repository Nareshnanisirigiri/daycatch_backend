import dns from "dns";
import { promises as dnsPromises } from "dns";

// Use reliable public DNS servers
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function testDNS() {
  try {
    console.log("🔎 Testing MongoDB SRV DNS...\n");

    const srvRecords = await dnsPromises.resolveSrv(
      "_mongodb._tcp.cluster0.ztczbol.mongodb.net"
    );

    console.log("✅ SRV Records Found:");
    console.log(srvRecords);

    console.log("\n🔎 Testing shard host lookup...\n");

    for (const record of srvRecords) {
      const res = await dnsPromises.lookup(record.name);
      console.log(`✅ ${record.name} →`, res.address);
    }

    console.log("\n🎉 DNS Resolution Working Correctly\n");
    return true;

  } catch (err) {
    console.error("\n❌ DNS Resolution Failed:");
    console.error(err);
    return false;
  }
}

export default testDNS;
