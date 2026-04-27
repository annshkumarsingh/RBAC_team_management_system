import mongoose, { Document, Schema } from "mongoose";

export interface ITeam extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const teamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Team = mongoose.model<ITeam>("Team", teamSchema);

export default Team;