export default function handler(req, res) {
  res.status(200).json({
    university: "Sunrise International University",
    courses: [
      { name: "B.Tech", fee_min: 90000, fee_max: 160000 },
      { name: "MBA", fee_min: 80000, fee_max: 140000 },
      { name: "MCA", fee_min: 70000, fee_max: 120000 }
    ]
  });
}