// Our server: it sends the page and the data.
const express = require("express");
const app = express();

// Everything in the public folder goes out as it is: the page, its css and js.
app.use(express.static(__dirname + "/public"));

// The list for our screen. For now it comes from the JSON file.
// Later this line will ask the database instead.



app.get("/api/admin-booking", (req, res) => {
    try{
        res.sendFile(__dirname + "/data/booking-services.json");
    }
    catch(err){
        res.status(500).json({ error: "Szerver hiba, próbálja újra!"});
    }
});

app.listen(3000, () => {
  console.log("Running: http://localhost:3000");
});