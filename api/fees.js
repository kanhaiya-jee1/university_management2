export default function handler(req, res) {
  res.status(200).json({
    year: 2024,
    average_package: "₹5.2 LPA",
    highest_package: "₹21 LPA",
    recruiters: ["TCS", "Infosys", "Accenture", "Google"]
  });
}