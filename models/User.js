import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// Define the user fields
const userFields = {
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    }
};

// Define the schema options
const schemaOptions = {
    timestamps: true
};

// Create the schema
const userSchema = new mongoose.Schema(userFields, schemaOptions);

// Hash the password before saving
userSchema.pre('save', async function () {
    const passwordModified = this.isModified('password');

    if (!passwordModified) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);
});

// Create the model
const User = mongoose.model('User', userSchema);

export default User;