const axios = require("axios");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2ZW5rYXRhc2FpcHJhc2FkdmVtdWxhMTk4OEBnbWFpbC5jb20iLCJleHAiOjE3ODA2Mzc3NjgsImlhdCI6MTc4MDYzNjg2OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImZkMDllMGJiLTg5MzktNGQ0Yi1iMjE4LWJhM2RkYWY4ZDY1OSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZlbXVsYSB2ZW5rYXRhIHNhaSBwcmFzYWQiLCJzdWIiOiI4OTY3MDZhMS1iYTQwLTQyMDgtODBlZi1jYjZjMjkwYTZkMmMifSwiZW1haWwiOiJ2ZW5rYXRhc2FpcHJhc2FkdmVtdWxhMTk4OEBnbWFpbC5jb20iLCJuYW1lIjoidmVtdWxhIHZlbmthdGEgc2FpIHByYXNhZCIsInJvbGxObyI6IjIzYnExYTA1bjYiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI4OTY3MDZhMS1iYTQwLTQyMDgtODBlZi1jYjZjMjkwYTZkMmMiLCJjbGllbnRTZWNyZXQiOiJWTVBZaEp2YnZid2d5WEpKIn0.XMiCJJmpapOpDEQ__8bRUycSxYxuXLfKnZjYrhARj_0";

async function getVehicles() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(response.data);
  } catch (error) {
    console.log("Error:");
    console.log(error.response?.data || error.message);
  }
}

getVehicles();