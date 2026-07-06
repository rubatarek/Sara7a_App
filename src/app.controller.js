import { successResponse } from "./Utils/response/success.response.js";
import { globalErrorHandler , NotFoundException } from "./Utils/response/error.response.js";
import {authRouter ,messageRouter,userRouter} from "./Modules/index.js";

const bootstrap = async(app,express) =>{

    app.use(express.json());

    app.get("/", (req,res) =>{
        successResponse({res, statusCode: 201, message:"Hello from API"});
    });

    app.use("/api/v1/auth", authRouter);
    app.use("/api/v1/message", messageRouter);
    app.use("/api/v1/user", userRouter);

    app.all("/*dummy",(req,res) => {
        NotFoundException("Not Found Handler!!");
    });

    app.use(globalErrorHandler);
};
    
export default bootstrap;