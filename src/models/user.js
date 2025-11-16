const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        
    },
     
});

userSchema.methods.getJWT = async function() {
    const user = this
    return jwt.sign({ id: user._id  }, 'SecretKey', { expiresIn: '1h' });
}


userSchema.methods.passWordValidation = function(passwordInputByUser) {
    const user = this
    return bcrypt.compare(passwordInputByUser, user.password);

}


module.exports = mongoose.model('User', userSchema);