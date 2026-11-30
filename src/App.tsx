import React, { useState } from 'react';
import Papa from "papaparse"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from "chart.js";
import { Bar } from "react-chartjs-2";
import Kouc from "./assets/kouc.jpg";
// https://www.youtube.com/watch?v=eUz8ZDsQfP8

const isBenford = (nums: number[]) => {
  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] < nums[i + 1]) return false;
  }
  return true;
};

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);
// https://www.npmjs.com/package/react-chartjs-2
export default function App() {
    const [counts, setCounts] = useState<number[]>([]);

    const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        Papa.parse<Record<string, string>>(file, {
            header: true,
            skipEmptyLines: true,
            complete: function(result) {

                const dem = result.data.map((row) => row.dem);
                const digitCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0];
                dem.forEach((value) => {
                    const first = value.match(/[1-9]/);
                    if (first) digitCounts[Number(first[0]) - 1]++;
                });
                console.log(digitCounts);
                //setColumn(columnArray[0]); //headery

                setCounts(digitCounts);
            }
        })

    }

    const chartData = {
        labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
        datasets: [{
            label: "dem",
            data: counts,
            backgroundColor: [
                "red",
                "orange",
                "gold",
                "green",
                "teal",
                "blue",
                "purple",
                "pink",
                "gray",
            ],
        }],
    };
    
    return (
        <>
            <h1>Zákon Johna Benforda</h1>
            <h2>(Přizpůsoben pro datovou sadu výšek hor v nepálu)</h2>
            <input
                type="file"
                accept='.csv'
                onChange={handleFile}
            />
            
            {counts.length > 0 && (
                <div style={{ width: 600 }}>
                    <Bar data={chartData} />
                </div>
            )}
            {counts.length > 0 && !isBenford(counts) && (
                <img src={Kouc} alt="sigma" />
            )}
        </>
    );
}