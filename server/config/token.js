import jwt from 'jsonwebtoken'; 



const genToken = async (userID) => {
    return jwt.sign(
        {
            userId: userID
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '7d'
        }
    );
};

export default genToken;    