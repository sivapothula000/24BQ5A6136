require("dotenv").config();
const axios=require("axios");
const TOKEN=process.env.ACCESS_TOKEN;
async function main(){
const depots=await axios.get(
    "http://4.224.186.213/evaluation-service/depots",
    {
        headers:{
            Authorization: `Bearer ${TOKEN}`
        }
    }
);
const vehicles=await axios.get(
    "http://4.224.186.213/evaluation-service/vehicles",
    {
        headers:{
            Authorization: `Bearer ${TOKEN}`
        }
    }
);
function knapsack(vehicles,capacity){
    const n=vehicles.length;
    const dp=Array(n+1).fill().map(()=>Array(capacity+1).fill(0));
    for(let i=1;i<=n;i++){
        const duration=vehicles[i-1].Duration;
        const impact=vehicles[i-1].Impact;
        for(let h=0;h<=capacity;h++){
            if(duration<=h){
                dp[i][h]=Math.max(impact+dp[i-1][h-duration],
                    dp[i-1][h]
                );
            }else{
                dp[i][h]=dp[i-1][h];
            }
        }
    }
    return dp[n][capactiy];
}
for(const depot of depots.data.depots){
    const capacity=depot.MechanicHours;
    const answer=knapsack(vehicles.data.vehicles,capacity);
    console.log(
        `Depot ${depot.ID}`,
        answer
    );
}
}
main();