import mongoose, { Document, Schema, Types } from "mongoose";

export interface ITeamMembership extends Document {
  user: Types.ObjectId;
  team: Types.ObjectId;
  roles: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const teamMembershipSchema = new Schema<ITeamMembership>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    team: {
      type: Schema.Types.ObjectId,
      ref: "Team",
      required: true,
      index: true,
    },
    roles: [
      {
        type: Schema.Types.ObjectId,
        ref: "Role",
      },
    ],
  },
  { timestamps: true }
);

teamMembershipSchema.index({ user: 1, team: 1 }, { unique: true });

const TeamMembership = mongoose.model<ITeamMembership>(
  "TeamMembership",
  teamMembershipSchema
);

export default TeamMembership;