const http = require("http");
const path = require("path");
const fs = require("fs");
const { getProfile } = require("./modules/profile");

const server = http.createServer((req, res) => {

    if (req.url === "/api/profile") {

        getProfile((err, data) => {
            if (err) {
                res.writeHead(500);
                res.end("Error loading data");
            } else {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(data));
            }
        });

}
else if (req.url === "/submit-feedback" && req.method === "POST") {

    let body = "";

    req.on("data", chunk => {
        body += chunk.toString();
    });

    req.on("end", () => {

        const feedback = JSON.parse(body);

        fs.readFile("feedback.json", "utf8", (err, data) => {

            let feedbacks = [];

            if (!err && data) {
                feedbacks = JSON.parse(data);
            }

            feedbacks.push(feedback);

            fs.writeFile("feedback.json", JSON.stringify(feedbacks, null, 2), err => {

                if (err) {
                    res.writeHead(500);
                    res.end("Error saving feedback");
                    return;
                }

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Feedback saved" }));

            });

        });

    });

}
else {

        let filePath = path.join(__dirname, "public",
            req.url === "/" ? "index.html" : req.url);

        let ext = path.extname(filePath);

        let contentType = "text/html";
        if (ext === ".css") contentType = "text/css";
        if (ext === ".js") contentType = "text/javascript";
        if (ext === ".jpg") contentType = "image/jpeg";

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end("Not Found");
            } else {
                res.writeHead(200, { "Content-Type": contentType });
                res.end(content);
            }
            
        });
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});