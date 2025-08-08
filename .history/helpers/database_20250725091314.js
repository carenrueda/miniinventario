import mongoose from 'mongoose';

export const isValidObjectId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

export const toObjectId = (id) => {
    return new mongoose.Types.ObjectId(id);
};