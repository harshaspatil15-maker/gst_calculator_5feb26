const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/find",(req,res) =>{
           let productname = req.query.productname;
           const baseprice = Number(req.query.baseprice);
           const gst = Number(req.query.gst);
           const gstAmount = (baseprice * gst) / 100;
          const finalAmt = baseprice + gstAmount;

          const logData = 
               `Date:${new Date().toString()}\n` +`Product Name:${productname} \n` + `Final Amount: ${finalAmt} \n`;
          fs.appendFile("log.txt",logData,
   (err) =>{
                 if(err) {
                                     console.log(err);
                  }
                
                    res.json({ status: "ok" });
});
});

app.get("/download-log",(req, res) => {
       res.download("log.txt");
});


 
  app.listen(9000, () => { console.log("ready to serve @9000")});
          