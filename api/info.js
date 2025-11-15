export default function handler(req, res) {
  res.status(200).json({
    university: "Sunrise International University",
    founded: 2005,
    courses: ["B.Tech", "MBA", "MCA"],
    email: "admissions@sunriseuni.edu"
  });
}