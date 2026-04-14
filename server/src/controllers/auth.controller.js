import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";
import { sendEmail } from "../services/email.service.js";
import { generateOTP, getOtpHtml } from "../utils/utils.js";
import otpModel from "../models/otp.model.js";


/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const isAlreadyExist = await userModel.findOne({
            $or: [{ email }, { username }]
        });

        if (isAlreadyExist) {
            return res.status(409).json({ message: "User with this email or username already exists" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hashPassword
        });

        const otp = generateOTP();
        const html = getOtpHtml(otp, user.username);
        const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
        await otpModel.create({
            email,
            user: user._id,
            otpHash
        })
        await sendEmail(email, "Verify your email", "", html);

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                verified: user.verified
            },
        });


    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        if (!user.verified) {
            return res.status(403).json({ message: "Email not verified. Please verify your email before logging in." });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const refreshToken = jwt.sign({ id: user._id }, config.jwtSecret, { expiresIn: "7d" });

        const refreshTokenHash = await crypto.createHash('sha256').update(refreshToken).digest('hex');
        const session = await sessionModel.create({
            user: user._id,
            refreshTokenHash,
            ip: req.ip,
            userAgent: req.headers['user-agent']
        });

        const accessToken = jwt.sign({ id: user._id, sessionId: session._id }, config.jwtSecret, { expiresIn: "15m" });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            },
            accessToken
        });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}


/**
 * @desc    Get current user details
 * @route   GET /api/auth/get-me
 * @access  Private
 */
export const getMe = async (req, res) => {
    try {
        const user = req.user;
        res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const refreshToken = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({ message: "Unauthorized Access1" });
    }

    try {
        const decoded = jwt.verify(refreshToken, config.jwtSecret);

        const refreshTokenHash = await crypto.createHash('sha256').update(refreshToken).digest('hex');
        const session = await sessionModel.findOne({ refreshTokenHash, revoked: false });

        if (!session) {
            return res.status(401).json({ message: "Unauthorized Access2" });
        }

        const accessToken = jwt.sign({ id: decoded.id }, config.jwtSecret, { expiresIn: "15m" });
        const newRefreshToken = jwt.sign({ id: decoded.id }, config.jwtSecret, { expiresIn: "7d" });

        const newRefreshTokenHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex');
        session.refreshTokenHash = newRefreshTokenHash;
        await session.save();

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({ accessToken });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const logoutUser = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }

    const refreshTokenHash = await crypto.createHash('sha256').update(refreshToken).digest('hex');
    const session = await sessionModel.findOne({ refreshTokenHash, revoked: false });

    if (!session) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }

    session.revoked = true;
    await session.save();

    return res.status(200).json({ message: "Logged out successfully" });
}

export const logoutAllSessions = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({ message: "Unauthorized Access" });
    }

    const decoded = jwt.verify(refreshToken, config.jwtSecret);
    await sessionModel.updateMany({ user: decoded.id, revoked: false }, { revoked: true });
    return res.status(200).json({ message: "All sessions logged out successfully" });
}

export const verifyEmail = async (req, res) => {
    const { email, otp } = req.body;

    const otpHash = crypto.createHash('sha256').update(otp).digest('hex');
    const otpRecord = await otpModel.findOne({ email, otpHash });
    if (!otpRecord) {
        return res.status(400).json({ message: "Invalid OTP" });
    }

    const user = await userModel.findByIdAndUpdate(otpRecord.user, { verified: true }, { new: true });

    await otpModel.deleteMany({ user: otpRecord.user });

    res.status(200).json({
        message: "Email verified successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}