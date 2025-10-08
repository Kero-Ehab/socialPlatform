import express from "express"
import dotenv from 'dotenv'
import bootstrap from "./src/app.controller.js";
import chalk from 'chalk';
//import serverless from "serverless-http";




dotenv.config();
const app= express();
bootstrap(app,express);




const port = process.env.PORT
//app.listen(port , ()=> console.log(`Example app listening on port ${port}!`))
app.listen(port, () => console.log(chalk.blue.bgGreen.bold(`Example app listening on port ${port}!`)))



export default app;
