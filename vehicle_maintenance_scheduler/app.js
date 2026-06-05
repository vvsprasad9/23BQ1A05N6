const axios = require("axios");
const selectVehicles = require("./scheduler");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2ZW5rYXRhc2FpcHJhc2FkdmVtdWxhMTk4OEBnbWFpbC5jb20iLCJleHAiOjE3ODA2Mzc3NjgsImlhdCI6MTc4MDYzNjg2OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImZkMDllMGJiLTg5MzktNGQ0Yi1iMjE4LWJhM2RkYWY4ZDY1OSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZlbXVsYSB2ZW5rYXRhIHNhaSBwcmFzYWQiLCJzdWIiOiI4OTY3MDZhMS1iYTQwLTQyMDgtODBlZi1jYjZjMjkwYTZkMmMifSwiZW1haWwiOiJ2ZW5rYXRhc2FpcHJhc2FkdmVtdWxhMTk4OEBnbWFpbC5jb20iLCJuYW1lIjoidmVtdWxhIHZlbmthdGEgc2FpIHByYXNhZCIsInJvbGxObyI6IjIzYnExYTA1bjYiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI4OTY3MDZhMS1iYTQwLTQyMDgtODBlZi1jYjZjMjkwYTZkMmMiLCJjbGllbnRTZWNyZXQiOiJWTVBZaEp2YnZid2d5WEpKIn0.XMiCJJmpapOpDEQ__8bRUycSxYxuXLfKnZjYrhARj_0";

async function runScheduler() {
  try {
    const depotResponse = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const vehicleResponse = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const depots = depotResponse.data.depots;
    const vehicles = vehicleResponse.data.vehicles;

    for (const depot of depots) {
      const selectedVehicles = selectVehicles(
        vehicles,
        depot.MechanicHours
      );

      const totalDuration = selectedVehicles.reduce(
        (sum, vehicle) => sum + vehicle.Duration,
        0
      );

      const totalImpact = selectedVehicles.reduce(
        (sum, vehicle) => sum + vehicle.Impact,
        0
      );

      console.log(`\nDepot ${depot.ID}`);
      console.log(`Available Hours: ${depot.MechanicHours}`);
      console.log(`Used Hours: ${totalDuration}`);
      console.log(`Total Impact: ${totalImpact}`);
      console.log(
        "Selected Tasks:",
        selectedVehicles.map(v => v.TaskID)
      );
    }
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

runScheduler();