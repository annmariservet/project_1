const http = require("http");
const fs = require("fs");
//lisame mooduli
const url = require("url");
//moodul, et lisada virtuaalsele faili süsteemile päris failitee osi
const path = require("path");
const dateEt = require("./src/dateTimeET");

const textRef = "txt/vanasonad.txt";
const pageStart = '<!DOCTYPE html>\n<html lang="et">\n<head>\n\t<meta charset="utf-8">\n\t<title>Ann-Mari Servet, veebiprogrammeerimine</title>\n</head>\n<body>';
const pageBody = '\n\t<h1>Ann-Mari Servet, veebiprogrammeerimine</h1>\n\t<p>See leht on loodud <a href="https://www.tlu.ee/">Tallinna Ülikoolis</a> veebiprogrammeerimise kursusel ja ei oma mõistlikku sisu.</p>\n\t<hr>\n';
const pageBanner = '<img src="vp_banner_2025_AA.jpg" alt="Kursuse bänner">';
const hobiPilt = '<img src="pilates.jpg" alt="Pilt pilatese poosist">';
const pageEnd = '\n</body>\n</html>';

http.createServer(function(req, res){
	//vaatan päringut (req), mida klient tahab
	console.log("Praegune URL: " + req.url);
	//eraldame (parse) puhta URL-i ilma paramertrite jms kraamita
	let currentUrl = url.parse(req.url, true);
	console.log("Puhas url: " + currentUrl.pathname);

	//loome marsruudid erinevate urlide jaoks

	//avaleht

	if(currentUrl.pathname === "/"){
		res.writeHead(200, {"Content-type": "text/html"});
		res.write(pageStart);
		res.write(pageBanner);
		res.write(pageBody);
		res.write("\n\t<p>Täna on " + dateEt.weekDay() + " " + dateEt.longDate() + ".</p>");
		res.write('\n\t<p>Vaata ka valikut <a href="/vanasonad">vanasõnu<\a>.<\p>');
		res.write(pageEnd);
		return res.end();
	}

	else if(currentUrl.pathname === "/vanasonad"){

		res.writeHead(200, {"Content-type": "text/html"});
		fs.readFile(textRef, "utf8", (err, data)=>{
			if(err){
				res.write(pageStart);
				res.write(pageBanner);
				res.write(pageBody);
				res.write("\n\t<p>Täna on " + dateEt.weekDay() + " " + dateEt.longDate() + ".</p><p>Kahjuks tänaseks ühtki vanasõna välja pakkuda pole!</p>");
				res.write(pageEnd);
				return res.end();
			} else {
				let oldWisdomList = data.split(";");
				let folkWisdomOutput = "\n\t<ol>";
				for (let i = 0; i < oldWisdomList.length; i ++){
					folkWisdomOutput += "\n\t\t<li>" + oldWisdomList[i] + "</li>";
				}
				folkWisdomOutput += "\n\t</ol>";
				res.write(pageStart);
				res.write(pageBanner);
				res.write(pageBody);
				res.write("\n\t<p>Täna on " + dateEt.weekDay() + " " + dateEt.longDate() + ".</p>");
				res.write("\n\t<h2>Valik Eesti vanasõnu</h2>");
				res.write(folkWisdomOutput);
				res.write(pageEnd);
				return res.end();
			}
		});
	} //"/vanasonad" lõppeb

	else if(currentUrl.pathname === "/hobid"){
		res.writeHead(200, {"Content-type": "text/html"});
		res.write(pageStart);
		res.write(pageBanner);
		res.write(pageBody);
		res.write("\n\t<h2>Minu Hobid</h2>");
		res.write('\n\t<p>Üks minu hobidest on <a href="https://www.myfitness.ee/fusion-pilates-treeningprogramm/">Fusion Pilates</a>, mida käin tegemas <a href="https://www.myfitness.ee">MyFitness</a> spordiklubis</p>');
		res.write(hobiPilt);
		res.write(pageEnd);
		return res.end();
	} //lõppeb /hobid leht

	else if(currentUrl.pathname === "/vp_banner_2025_AA.jpg") {
		//liidame veebilehe aadressile vajaliku päris kataloogi nime
		let bannerPath = path.join(__dirname, "images");// kaks ala kriipsu __
		fs.readFile(bannerPath + currentUrl.pathname, (err, data)=>{
			if(err){
				throw(err)
			} 
			else {
				res.writeHead(200, {"content-type": "image/jpeg"});
				res.end(data);
			}
		});
	} //bänner

	else if(currentUrl.pathname === "/pilates.jpg") {
		let hobiPath = path.join(__dirname, "images");// kaks ala kriipsu __
		fs.readFile(hobiPath + currentUrl.pathname, (err, data)=>{
			if(err){
				throw(err)
			} 
			else {
				res.writeHead(200, {"content-type": "image/jpeg"});
				res.end(data);
			}
		});
	}

	else {
		res.end("Viga 404, sellist lehte ei ole olemas!");
	}
}).listen(5309);