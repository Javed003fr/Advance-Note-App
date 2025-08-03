import { Model, model, Schema } from "mongoose";
import {
  IAddress,
  IUser,
  UserInstanceMethod,
  UserStaticMethods,
} from "../interfaces/user.interface";
import validator from "validator";
import bcrypt from "bcryptjs";
import { Note } from "./notes.models";

type UserModelType = Model<IUser, {}, UserInstanceMethod, UserStaticMethods>;

const addressSchema = new Schema<IAddress>(
  {
    city: { type: String },
    street: { type: String },
    zip: { type: Number },
  },
  {
    _id: false,
  }
);

const userSchema = new Schema<IUser, UserStaticMethods, UserInstanceMethod>(
  {
    firstName: {
      type: String,
      required: [true, "Please fill up the first name"],
      trim: true,
      minLength: [5, "First Name must be at least 5 Character"],
      maxLength: 50,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: [18, "Age must be at least 18years, got {VALUE}"],
      max: 60,
    },
    email: {
      type: String,
      unique: [
        true,
        "This email is already exist. Please provide another email.",
      ],
      required: true,
      lowercase: true,
      trim: true,
      //   validate: {
      //     validator: function (value) {
      //       return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      //     },
      //     message: function (props) {
      //       return `Email ${props.value} is not a valid email`;
      //     },
      //   },
      validate: [validator.isEmail, "Invalid Email sent {VALUE}"],
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      uppercase: true,
      enum: {
        values: ["USER", "ADMIN", "SUPERADMIN"],
        message: "Role is not valid. got {VALUE} role.",
      },
      default: "USER",
    },
    address: {
      type: addressSchema,
    },
  },
  {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.method("hashPassword", async function (plainPassword: string) {
  const password = await bcrypt.hash(plainPassword, 10);
  return password;
});

userSchema.static("hashPassword", async function (plainPassword: string) {
  const password = await bcrypt.hash(plainPassword, 10);
  return password;
});

// Pre Hooks
// Document Middleware
userSchema.pre("save", async function (next) {
  // console.log("inside pre save hook");
  this.password = await bcrypt.hash(this.password, 10);
  // console.log(this);
  next();
});

// Query Middleware:
userSchema.pre("find", function (next) {
  console.log("Inside pre find hook");
  next();
});

// Post Hook
// Document Middleware:
/**
  schema.post('save', function(doc) {
  console.log('%s has been saved', doc._id);
});
*/

userSchema.post("save", function (doc, next) {
  console.log(`${doc.email} has been saved!!`);
  next();
});

// Query Middleware:
userSchema.post("findOneAndDelete", async function (doc, next) {
  if (doc) {
    console.log(doc);
    await Note.deleteMany({ user: doc._id });
  }
  next();
});

userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// export const User = model<IUser>("User", userSchema);
export const User = model<IUser, UserModelType>("User", userSchema);
