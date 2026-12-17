import { useState } from "react";

export default function App() {
  const [result, setResult] = useState("Click to test the connection.");

  async function checkConnection() {
    setResult("Connecting...");

    try {
      const response = await fetch("/api/hello");

      if (!response.ok) {
        throw new Error("The API returned an error.");
      }

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult(
        error instanceof Error ? error.message : "Connection failed."
      );
    }
  }

  async function retrieveDate() {
    setResult("Connecting...");

    try {
      const response = await fetch("api/date");

      if(!response.ok) {
        throw new Error("The API returned an error.");
      }

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));

    }catch (error) {
      setResult(
        error instanceof Error ? error.message : "Connection failed."
      );
  }

  return (
    <main>
      <h1>Habit Tracker</h1>
      <table>

      </table>
      <tr>
        <th>date</th>
        <th>ate healthy</th>
        <th>worked out</th>
      </tr>
      <tr >
        <td>{retrieveDate}</td>
      </tr>
      <button onClick={}>
        Check database connection
      </button>
      <pre>{result}</pre>
    </main>
  );
}