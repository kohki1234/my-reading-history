"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const axios_1 = __importDefault(require("axios"));
const router = (0, express_1.Router)();
router.get('/search', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const query = req.query.query;
    if (!query) {
        res.status(400).json({ error: 'Query parameter is required' });
        return;
    }
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        // For development/demo purposes if no key is provided, return a mock response or error
        console.warn('TMDB_API_KEY is not set');
        // res.status(500).json({ error: 'Server configuration error: TMDB_API_KEY missing' });
        // return;
    }
    try {
        // If we have a key, call TMDB. 
        // If not, and for the sake of this exercise if the user hasn't provided one, 
        // we might want to fail gracefully or mock. 
        // For now, let's assume the user will provide it or we fail.
        if (!apiKey) {
            throw new Error("TMDB_API_KEY not configured");
        }
        const response = yield axios_1.default.get(`https://api.themoviedb.org/3/search/movie`, {
            params: {
                api_key: apiKey,
                query: query,
            },
        });
        res.json(response.data);
    }
    catch (error) {
        console.error('Error fetching data from TMDB:', error.message);
        res.status(500).json({ error: 'Failed to fetch data from TMDB' });
    }
}));
exports.default = router;
