import express, { Request, Response } from "express";
import { User } from "../models/user.model";
import z, { email } from "zod";
import bcrypt from "bcryptjs";

export const usersRoute = express.Router();

const createUserZodSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  age: z.number(),
  email: z.string(),
  password: z.string(),
  role: z.string().optional(),
});

usersRoute.post("/create-user", async (req: Request, res: Response) => {
  try {
    // const zodbody = await createUserZodSchema.parseAsync(req.body);
    const body = req.body;

    // const password = await bcrypt.hash(body.password, 10);
    // console.log(password);

    // body.password = password;

    // console.log(body, "zod body");

    // const user = await User.create(body);  // static method

    /**  // Built in and custom instance methods:
    const user = new User(body); // instance method

    const password = await user.hashPassword(body.password);
    console.log(password);

    user.password = password;

    await user.save(); // instance method (to create user)
     */

    // Built in and custom static methods:

    // const password = await User.hashPassword(body.password);
    // console.log(password, "Static");

    // body.password = password;

    const user = await User.create(body);

    res.status(201).json({
      success: true,
      message: "User Created Successfully",
      user: user,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: error.message,
      error,
    });
  }
});

usersRoute.get("/", async (req: Request, res: Response) => {
  const userEmail = req.query.email ? req.query.email : "";
  console.log(userEmail);
  let users = [];
  // Filtering:
  // if (userEmail) {
  //   users = await User.find({ email: userEmail });
  // } else {
  //   users = await User.find();
  // }

  // Sorting:
  // users = await User.find().sort({"email": "asc"});
  // users = await User.find().sort({ email: "ascending" });
  // users = await User.find().sort({ email: "desc" });
  // users = await User.find().sort({ email: 1 });
  // users = await User.find().sort({ email: -1 });

  // Skipping: শুরু থেকে বাদ দিয়ে বাকিগুলা দেখানো
  // users = await User.find().skip(6);

  // Limiting: শুরু থেকে দেখানো
  users = await User.find().limit(2);

  //Skipping আর Limiting হল একে অন্যের বিপরীত

  res.status(201).json({
    success: true,
    message: "Get All Users",
    users,
  });
});

usersRoute.get("/:userId", async (req: Request, res: Response) => {
  const userId = req.params.userId;
  const user = await User.findById(userId);

  res.status(201).json({
    success: true,
    message: "Get single user Successfully",
    user,
  });
});

usersRoute.delete("/:userId", async (req: Request, res: Response) => {
  const userId = req.params.userId;
  // const user = await User.findByIdAndDelete(userId);
  const user = await User.findOneAndDelete({ _id: userId });

  res.status(201).json({
    success: true,
    message: "user deleted successfully",
    user,
  });
});

usersRoute.patch("/:userId", async (req: Request, res: Response) => {
  const userId = req.params.userId;
  const updatedBody = req.body;
  const user = await User.findByIdAndUpdate(userId, updatedBody, { new: true });

  res.status(201).json({
    success: true,
    message: "User Updated Successfully",
    user,
  });
});
