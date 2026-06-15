import { useState } from "react";
import "./App.css";

type TimetableItem = {
  id: number;
  busStop: string;
  time: string;
  destination: string;
};

function App() {
  const [busStop, setBusStop] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [destination, setDestination] = useState<string>("");

  const [items, setItems] = useState<TimetableItem[]>([
    {
      id: 1,
      busStop: "中央駅前",
      time: "08:30",
      destination: "市役所行き",
    },
    {
      id: 2,
      busStop: "東高校前",
      time: "09:15",
      destination: "中央駅行き",
    },
  ]);

  const addItem = (): void => {
    if (!busStop || !time || !destination) {
      alert("すべて入力してください");
      return;
    }

    const newItem: TimetableItem = {
      id: Date.now(),
      busStop,
      time,
      destination,
    };

    setItems([...items, newItem]);

    setBusStop("");
    setTime("");
    setDestination("");
  };

  const deleteItem = (id: number): void => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <h1>バス時刻表管理（TypeScript版）</h1>

      <div className="form">
        <input
          type="text"
          placeholder="バス停名"
          value={busStop}
          onChange={(e) => setBusStop(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <input
          type="text"
          placeholder="行き先"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <button onClick={addItem}>追加</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>バス停</th>
            <th>時刻</th>
            <th>行き先</th>
            <th>操作</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.busStop}</td>
              <td>{item.time}</td>
              <td>{item.destination}</td>
              <td>
                <button
                  className="delete"
                  onClick={() => deleteItem(item.id)}
                >
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="count">
        登録件数：{items.length}件
      </p>
    </div>
  );
}

export default App;
