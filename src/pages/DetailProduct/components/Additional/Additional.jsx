import React from "react";

const data = [
  { title: "Size", desc: ["S, ", "M, ", "L"] },
  { title: "Material", desc: ["Cotton", "Leather"] },
  { title: "Color", desc: ["White", "Black"] },
];
function Additional() {
  return (
    <div>
      {data.map((item) => (
        <table>
          <tbody>
            <tr>
              <td>
                <p style={{ fontSize: "16px", color: "#888888" }}>
                  {item.title}
                </p>
              </td>
              <td>
                <p style={{ fontSize: "15px", color: "#555555" }}>
                  {item.desc}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
}

export default Additional;
