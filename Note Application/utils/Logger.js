//console.log is fine for just learning,its just prints
//but in real prpjects:
//You need to log saved files,add timestamps on every file,u need to seggregate according to different lines ->info,warn,eror,can colorize the coding in the terminal

//import winston
const {createLogger,format,transports}=require('winston')

//combine--store all the logs

const {combine,timestamp,printf,colorize}=format
//printing log formats
const logFormat=printf(
    ({level,message,timestamp})=>{
        return `[${timestamp}] ${level.toLowerCase()}:${message}`
    }
)

//create logger
const logger=createLogger(
    {
        level:'info',
        format:combine(
            timestamp({format:'YYYY-MM-DD HH:mm:ss'}),logFormat
        ),
        transports:[
            new transports.Console({
                format:combine(
                colorize(),timestamp({format:'YYYY-MM-DD HH:mm:ss'}),logFormat
            )
        }),
        new transports.File({
            filename:'logs/error.log',level:'error'
        }),
        new transports.File({
            filename:'logs/combined.log'
        })
        ]
    }
)


module.exports=logger